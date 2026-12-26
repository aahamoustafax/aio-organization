import { RecordList } from "../forms/RecordList";
import { ServiceProgress } from "../forms/ServiceProgress";
import type { ReactNode } from "react";
import { BankForm } from "@/components/forms/BankForm";
import { RecordPdf } from "@/components/forms/RecordPdf";
import type { Entry, User } from "@/lib/bank/server";
import { standing } from "@/lib/bank/validation";
import { copy, forms, type Field, type SectionKey } from "@/lib/content";
import { Registration } from "./Bank";

export function Dashboard({ user, rows, c }: { user: User; rows: Entry[]; c: typeof copy }) {
  const { labels: l } = c;
  const completed = rows.filter((r) => r.kind === "assignment" && r.state === "completed");
  const total = completed.reduce((n, r) => n + r.minutes, 0);

  const requests = rows.filter(
    (r) =>
      r.state === "approved" &&
      ["organizations", "students", "opportunity", "assistance"].includes(r.kind),
  );
  const field = (name: Field, type = "text") => (
    <label key={name}>
      {l[name]}
      <input name={name} type={type} maxLength={180} required />
    </label>
  );
  const check = (label: string) => (
    <label className="agree">
      <input type="checkbox" required name="screened" />
      {label}
    </label>
  );
  const action = (op: string, submit: string, id?: string, children?: ReactNode) => (
    <BankForm op={op} submit={submit} messages={l} id={id}>
      {children}
    </BankForm>
  );
  const hours = (mins: number) => Number((mins / 60).toFixed(2));
  const reports = new Map<string, Entry[]>();
  if (user.admin)
    for (const row of completed) {
      for (const size of [4, 7]) {
        const period = row.details.date!.slice(0, size);
        reports.set(period, [...(reports.get(period) || []), row]);
      }
    }
  return (
    <>
      <div className="portal-metrics">
        {[user.admin ? "review" : "assigned", "submitted", "completed", "certificate"].map((k) => (
          <div key={k}>
            <span>{l[k as "assigned" | "review" | "submitted" | "completed" | "certificate"]}</span>
            <strong>
              {
                rows.filter((r) =>
                  k === "certificate"
                    ? r.kind === "certificate" && r.state === "approved"
                    : r.state === k,
                ).length
              }
            </strong>
          </div>
        ))}
      </div>
      {user.admin ? (
        <h2>
          {l.verified} · {hours(total)}
        </h2>
      ) : (
        <ServiceProgress
          levels={c.levels}
          title={l.levels}
          verified={l.verified}
          next={l.next}
          minutes={total}
        />
      )}
      {user.admin && (
        <div lang="en" dir="ltr">
          <details>
            <summary>Monthly and annual service reports</summary>
            {[...reports.entries()].sort().map(([period, entries]) => (
              <p key={period}>
                {period} · {new Set(entries.map((r) => r.owner_id)).size} volunteers ·{" "}
                {entries.length} assignments · {hours(entries.reduce((s, r) => s + r.minutes, 0))} h
              </p>
            ))}
          </details>
          <details>
            <summary>Volunteer participation and recognition</summary>
            {[...new Set(completed.map((r) => r.owner_id))].map((id) => {
              const list = completed.filter((r) => r.owner_id === id);
              const n = list.reduce((s, r) => s + r.minutes, 0);
              return (
                <p key={id}>
                  {list[0]?.email} · {hours(n)} h · {c.levels[standing(n).level]?.[1]}
                </p>
              );
            })}
          </details>
          <details>
            <summary>Publish a public opportunity</summary>
            <p>
              Use public details only. Never include names, contact details or private addresses.
            </p>
            {action(
              "publish",
              "Publish",
              undefined,
              <>
                {field("role")}
                {field("area")}
                {field("schedule")}
                {field("skills")}
              </>,
            )}
          </details>
        </div>
      )}
      <h2>{user.admin ? "Coordination desk" : l.history}</h2>
      <RecordList
        key={rows.map((r) => r.updated_at).join()}
        labels={{
          history: l.history,
          status: l.status,
          email: l.email,
          area: l.area,
          skills: l.skills,
        }}
        admin={user.admin}
        items={rows.map((row) => {
          const { kind, id, state, details: d } = row;
          const own = row.owner_id === user.id;
          const profile = kind === "register" || kind === "seniors";
          const description = Object.hasOwn(forms, kind)
            ? c.paths[kind as SectionKey][0]
            : kind === "assignment"
              ? l.task
              : kind === "certificate"
                ? l.certificate
                : kind === "letter"
                  ? l.letter
                  : kind === "opportunity"
                    ? l.available
                    : l.notes;
          return {
            id,
            status: l[state],
            content: (
              <details key={id}>
                <summary>
                  {description} · {l[state]} ·{" "}
                  {user.admin ? row.email : d.role || row.created_at.slice(0, 10)}
                </summary>
                <p>{id}</p>
                <dl>
                  {Object.entries(d).map(([k, v]) => (
                    <div key={k}>
                      <dt>{l[k as Field] || k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                {row.minutes > 0 && <p>{hours(row.minutes)} h</p>}
                {user.admin && (
                  <div lang="en" dir="ltr">
                    <p>
                      {row.created_at.slice(0, 10)} · {row.owner_id}
                    </p>
                    {row.reference && <p>Linked record · {row.reference}</p>}
                    {row.request_id && <p>Matched request · {row.request_id}</p>}
                    {Object.hasOwn(forms, kind) &&
                      state === "review" &&
                      action(
                        "approve",
                        "Approve",
                        id,
                        <>
                          {field("reason")}
                          {check(
                            "I reviewed consent, eligibility, identity and required screening. The reason is visible to the applicant.",
                          )}
                        </>,
                      )}
                    {Object.hasOwn(forms, kind) &&
                      state !== "declined" &&
                      action("decline", "Decline or suspend", id, field("reason"))}
                    {profile &&
                      state === "approved" &&
                      requests.length > 0 &&
                      action(
                        "assign",
                        "Confirm assignment",
                        id,
                        <>
                          <p>
                            Share the task and public meeting instructions only. Do not copy private
                            details.
                          </p>
                          <label>
                            Approved request
                            <select name="request_id" required>
                              <option value="">Select a request</option>
                              {requests.map((r) => (
                                <option value={r.id} key={r.id}>
                                  {r.kind} · {r.details.area} ·{" "}
                                  {r.details.org || r.details.role || r.details.name} ·{" "}
                                  {r.id.slice(0, 8)}
                                </option>
                              ))}
                            </select>
                          </label>
                          {field("role")}
                          {field("served")}
                          {field("date", "date")}
                          {field("time")}
                          {check(
                            "I verified the match, availability, consent, qualifications, supervision, insurance, safety checks and required permissions for this task.",
                          )}
                        </>,
                      )}
                    {kind === "assignment" && state === "submitted" && (
                      <>
                        {action(
                          "verify",
                          "Verify hours",
                          id,
                          <>
                            {field("feedback")}
                            {check("I independently confirmed attendance, timing and completion.")}
                          </>,
                        )}
                        {action(
                          "return",
                          "Reject hours and return for correction",
                          id,
                          field("feedback"),
                        )}
                      </>
                    )}
                    {((kind === "assignment" &&
                      state === "completed" &&
                      !rows.some((r) => r.kind === "certificate" && r.reference === id)) ||
                      (kind === "letter" && state === "review")) &&
                      action(
                        kind === "letter" ? "write" : "issue",
                        "Issue signed document",
                        id,
                        <>
                          <label>
                            Verified contribution or letter text
                            <textarea name="notes" maxLength={900} required />
                          </label>
                          {field("signature")}
                          {check("I am authorized to sign and issue this record for AIO.")}
                        </>,
                      )}
                    {["assignment", "opportunity", "certificate"].includes(kind) &&
                      !["declined", "completed"].includes(state) &&
                      action("close", "Close or revoke", id, field("reason"))}
                    {kind !== "note" &&
                      action("note", "Save private follow-up", id, field("notes"))}
                  </div>
                )}
                {own && profile && state !== "declined" && (
                  <details>
                    <summary>
                      {l.save} · {l.review}
                    </summary>
                    <Registration id={kind} row={row} email={user.email} c={c} />
                  </details>
                )}
                {own &&
                  kind === "assignment" &&
                  state === "assigned" &&
                  action(
                    "log",
                    l.send,
                    id,
                    <>
                      {field("start", "time")}
                      {field("end", "time")}
                      {field("report")}
                    </>,
                  )}
                {own &&
                  kind === "assignment" &&
                  state === "completed" &&
                  action("letter", l.requestLetter, id, field("topic"))}
                {state === "approved" && (kind === "certificate" || kind === "letter") && (
                  <>
                    <RecordPdf
                      title={
                        kind === "certificate" ? "Volunteer Service Certificate" : "Service Letter"
                      }
                      id={id}
                      label={l.download}
                      error={l.failed}
                      lines={[
                        d.name!,
                        d.role!,
                        d.date + " · " + Number(Number(d.hours).toFixed(2)) + " h",
                        d.notes!,
                        "Signed by " + d.signature,
                        "Issued " +
                          (kind === "letter" ? row.updated_at : row.created_at).slice(0, 10) +
                          " · " +
                          id,
                        "azaninternational.org/en/volunteer/verify",
                      ]}
                    />
                    {own &&
                      kind === "certificate" &&
                      (row.shared
                        ? action("unshare", l.unshare, id)
                        : action("share", l.share, id))}
                  </>
                )}
              </details>
            ),
          };
        })}
      />
    </>
  );
}
