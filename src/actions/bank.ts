"use server";
import { z } from "zod";
import { cookies, headers } from "next/headers";
import { refresh } from "next/cache";
import {
  auth,
  session,
  records,
  cookieName,
  configured,
  coordinator,
  type Entry,
  type User,
} from "@/lib/bank/server";
import { ensure, line, identifier, duration, application } from "@/lib/bank/validation";
import { forms, type FormKey } from "@/lib/content";
import { createRateLimiter } from "@/lib/rateLimit";
import { sendEmail } from "@/lib/email/send";
const throttle = createRateLimiter({ limit: 35, windowMs: 600000 });
const codes = createRateLimiter({ limit: 6, windowMs: 600000 });
type Result = { message: "ok" | "sent" | "failed" | "unknown" | "valid"; detail?: string };
async function notify(to: string) {
  if (!process.env.RESEND_API_KEY) return;
  await sendEmail({
    to,
    replyTo: coordinator,
    subject: "AIO Hamilton Volunteer Bank",
    text: "There is an update in your AIO account. Sign in to review it at https://www.azaninternational.org/en/volunteer/account. Please do not email sensitive information.",
  });
}
async function update(u: User, f: FormData, op: string) {
  const field = (name: string, max?: number) => line(f, name, max);
  const create = async (
    kind: Entry["kind"],
    details: Entry["details"],
    extra: Partial<Entry> = {},
  ) => {
    await records("", "POST", { owner_id: u.id, email: u.email, kind, details, ...extra });
  };
  const target = async (id: string) => {
    const [entry] = await records(
      "id=eq." + identifier(id) + (u.admin ? "" : "&owner_id=eq." + u.id + "&kind=neq.note"),
    );
    ensure(entry);
    return entry;
  };
  if (op === "apply") {
    const kind = field("kind") as FormKey;
    const details = application(kind, f);
    await create(kind, { ...details, consent: "AIO-2026-12" });
    return [u.email, coordinator];
  }
  if (op === "publish") {
    ensure(u.admin);
    await create(
      "opportunity",
      {
        role: field("role"),
        area: field("area"),
        schedule: field("schedule"),
        skills: field("skills"),
      },
      { state: "approved", reviewed_by: u.id },
    );
    return [];
  }
  const row = await target(field("id"));
  const { kind, state, details } = row;
  const patch = async (values: Partial<Entry>) => {
    await records(
      "id=eq." + row.id + "&updated_at=eq." + encodeURIComponent(row.updated_at),
      "PATCH",
      values,
    );
  };
  const owned = row.owner_id === u.id;
  const volunteer = kind === "register" || kind === "seniors";
  const reviewed = { reviewed_by: u.id };
  if (op === "edit") {
    ensure(owned && volunteer && state !== "declined");
    const revised = application(kind, f);
    await patch({
      state: "review",
      reviewed_by: null,
      details: { ...revised, consent: "AIO-2026-12" },
    });
    return [coordinator];
  }
  if (op === "log") {
    ensure(owned && kind === "assignment" && state === "assigned");
    const start = field("start"),
      end = field("end");
    const minutes = duration(details.date!, start, end);
    await patch({
      state: "submitted",
      minutes,
      details: { ...details, start, end, report: field("report", 1200) },
    });
    return [coordinator];
  }
  if (op === "letter") {
    ensure(owned && kind === "assignment" && state === "completed");
    await create(
      "letter",
      {
        name: details.name!,
        role: details.role!,
        date: details.date!,
        hours: String(row.minutes / 60),
        topic: field("topic"),
      },
      { reference: row.id },
    );
    return [coordinator];
  }
  if (op === "share" || op === "unshare") {
    ensure(owned && kind === "certificate" && state === "approved");
    await patch({ shared: op === "share" });
    return [];
  }
  ensure(u.admin);
  if (op === "note") {
    await create("note", { notes: field("notes", 1200) }, { reference: row.id });
    return [];
  }
  if (op === "approve" || op === "decline") {
    ensure(
      Object.hasOwn(forms, kind) &&
        state !== "declined" &&
        (state === "review" || op === "decline"),
    );
    if (op === "approve") ensure(f.get("screened") === "on");
    await patch({
      ...reviewed,
      state: op === "approve" ? "approved" : "declined",
      details: { ...details, reason: field("reason") },
    });
  } else if (op === "assign") {
    ensure(volunteer && state === "approved" && f.get("screened") === "on");
    const request = await target(field("request_id"));
    ensure(
      request.state === "approved" &&
        ["assistance", "organizations", "students", "opportunity"].includes(request.kind),
    );
    await create(
      "assignment",
      {
        name: details.name!,
        role: field("role"),
        served: field("served"),
        date: z.iso.date().parse(field("date")),
        time: field("time"),
      },
      {
        owner_id: row.owner_id,
        email: row.email,
        reference: row.id,
        request_id: request.id,
        state: "assigned",
        ...reviewed,
      },
    );
  } else if (op === "verify" || op === "return") {
    ensure(kind === "assignment" && state === "submitted" && row.owner_id !== u.id);
    const verified = op === "verify";
    if (verified) ensure(f.get("screened") === "on");
    await patch({
      ...reviewed,
      state: verified ? "completed" : "assigned",
      minutes: verified ? row.minutes : 0,
      details: { ...details, feedback: field("feedback") },
    });
  } else if (op === "issue" || op === "write") {
    const certificate = op === "issue";
    ensure(
      f.get("screened") === "on" &&
        (certificate
          ? kind === "assignment" && state === "completed"
          : kind === "letter" && state === "review"),
    );
    const content = {
      name: details.name!,
      role: details.role!,
      date: details.date!,
      hours: certificate ? String(row.minutes / 60) : details.hours!,
      signature: field("signature"),
      notes: field("notes", 900),
    };
    if (certificate)
      await create("certificate", content, {
        owner_id: row.owner_id,
        email: row.email,
        reference: row.id,
        state: "approved",
        ...reviewed,
      });
    else await patch({ ...reviewed, state: "approved", details: { ...details, ...content } });
  } else if (op === "close") {
    ensure(
      (kind === "opportunity" || kind === "certificate" || kind === "assignment") &&
        state !== "completed",
    );
    await patch({
      ...reviewed,
      state: "declined",
      minutes: 0,
      shared: false,
      details: { ...details, reason: field("reason") },
    });
    if (kind === "opportunity") return [];
  } else throw new Error("Unknown action");
  return [row.email];
}
export async function bankAction(_: Result | null, f: FormData): Promise<Result> {
  try {
    ensure(configured);
    const op = line(f, "op");
    const jar = await cookies();
    if (op === "logout") {
      jar.delete(cookieName);
      refresh();
      return { message: "ok" };
    }
    const h = await headers();
    const ip =
      h.get("x-vercel-forwarded-for") || h.get("x-forwarded-for")?.split(",")[0] || "local";
    ensure(throttle(ip));
    if (op === "lookup") {
      const [record] = await records(
        "select=details,updated_at&id=eq." +
          identifier(f.get("certificate")) +
          "&kind=eq.certificate&state=eq.approved&shared=eq.true",
      );
      if (!record) return { message: "unknown" };
      return {
        message: "valid",
        detail: [record.details.date, record.details.hours + " h"].join(" · "),
      };
    }
    if (op === "login" || op === "confirm") {
      const email = z.email().parse(line(f, "email", 254).toLowerCase());
      if (op === "login") {
        ensure(codes("ip" + ip) && codes("email" + email));
        await auth("otp", { email, create_user: true });
        return { message: "sent" };
      }
      const token = z
        .string()
        .regex(/^\d{6,10}$/)
        .parse(line(f, "code"));
      const result = await auth("verify", { token, email, type: "email" });
      ensure(result.user?.email_confirmed_at && result.user?.email?.toLowerCase() === email);
      jar.set(cookieName, z.string().min(20).parse(result.access_token), {
        secure: process.env.NODE_ENV === "production",
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: Math.min(3600, Number(result.expires_in) || 1800),
      });
    } else {
      const user = await session();
      ensure(user);
      const recipients = await update(user, f, op);
      await Promise.allSettled([...new Set(recipients)].map(notify));
    }
    refresh();
    return { message: "ok" };
  } catch {
    return { message: "failed" };
  }
}
