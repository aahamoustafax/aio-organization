// @vitest-environment node
import { beforeEach, expect, it, vi } from "vitest";
const mocks = vi.hoisted(() => ({ session: vi.fn(), records: vi.fn(), auth: vi.fn() }));
vi.mock("next/headers", () => ({ headers: () => new Headers(), cookies: () => ({}) }));
vi.mock("next/cache", () => ({ refresh: vi.fn() }));
vi.mock("@/lib/bank/server", () => ({
  ...mocks,
  configured: true,
  coordinator: "coordinator@example.org",
}));
vi.mock("@/lib/email/send", () => ({ sendEmail: vi.fn() }));
vi.mock("@/lib/content", async () => await import("@/content/bank"));
import { bankAction } from "@/actions/bank";
const id = "b9c11cc0-e43c-4d96-9d30-9ecad723eb4e",
  owner = "05c559a7-9549-4190-8e24-983747b60c9b";
const person = { id: owner, email: "user@example.org", admin: false };
function post(op: string, data: Record<string, string> = {}) {
  const form = new FormData();
  for (const [key, value] of Object.entries({ id, op, ...data })) form.set(key, value);
  return bankAction(null, form);
}
beforeEach(() => {
  vi.resetAllMocks();
  mocks.session.mockResolvedValue(person);
});
it("blocks unsigned requests before querying private rows", async () => {
  mocks.session.mockResolvedValue(null);
  expect((await post("approve")).message).toBe("failed");
  expect(mocks.records).not.toHaveBeenCalled();
});
it("scopes queries to the session and rejects forged coordinator actions", async () => {
  mocks.records.mockResolvedValue([
    { id, owner_id: owner, state: "review", kind: "register", details: {} },
  ]);
  expect((await post("approve", { admin: "true", screened: "on", reason: "test" })).message).toBe(
    "failed",
  );
  expect(mocks.records).toHaveBeenCalledTimes(1);
  expect(mocks.records.mock.calls[0]?.[0]).toContain("owner_id=eq." + owner);
});
it("requires a coordinator check before approving and uses conditional writes", async () => {
  mocks.session.mockResolvedValue({ ...person, admin: true });
  mocks.records.mockResolvedValue([
    { id, owner_id: owner, state: "review", kind: "register", details: {}, updated_at: "v1" },
  ]);
  expect((await post("approve", { reason: "Reviewed" })).message).toBe("failed");
  expect((await post("approve", { screened: "on", reason: "Reviewed" })).message).toBe("ok");
  expect(mocks.records).toHaveBeenLastCalledWith(
    "id=eq." + id + "&updated_at=eq.v1",
    "PATCH",
    expect.objectContaining({ state: "approved", reviewed_by: owner }),
  );
});
it("records reported time as pending and never accepts applicant-supplied hour totals", async () => {
  mocks.records.mockResolvedValue([
    {
      id,
      owner_id: owner,
      state: "assigned",
      kind: "assignment",
      details: { date: "2020-01-01" },
      updated_at: "v2",
    },
  ]);
  expect(
    (
      await post("log", {
        start: "12:00",
        end: "12:30",
        minutes: "800",
        report: "Sorted pantry items",
      })
    ).message,
  ).toBe("ok");
  expect(mocks.records).toHaveBeenLastCalledWith(
    expect.any(String),
    "PATCH",
    expect.objectContaining({ state: "submitted", minutes: 30 }),
  );
});
it("does not expose certificate holder details", async () => {
  mocks.session.mockResolvedValue(null);
  mocks.records.mockResolvedValue([
    { details: { date: "2020-01-01", name: "Private name", hours: "10" } },
  ]);
  const result = await post("lookup", { certificate: id });
  expect(mocks.records.mock.calls[0]?.[0]).toContain("shared=eq.true");
  expect(result).toEqual({ message: "valid", detail: "2020-01-01 · 10 h" });
});
