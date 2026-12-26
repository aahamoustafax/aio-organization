import { InterestPicker } from "../forms/InterestPicker";
import { activityIcons, VolunteerIcon } from "./VolunteerIcon";
import { ServiceProgress } from "../forms/ServiceProgress";
import { BankLinks } from "./VolunteerCards";
import Link from "next/link";
import { getLocale, localized } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/paths";
import {
  getSite,
  copy,
  bank,
  forms,
  common,
  optional,
  options,
  areas,
  fieldType,
  type SectionKey,
  type FormKey,
} from "@/lib/content";
import { configured, inbox, openings, statistics, session, type Entry } from "@/lib/bank/server";
import { BankForm } from "@/components/forms/BankForm";
import { Dashboard } from "./Dashboard";

export async function BankContact() {
  const { phone, email } = await getSite();
  const { labels: l, bank: b } = await localized(copy);
  return (
    <section id="bank-contact" className="bank-contact">
      <h2>{l.contact}</h2>
      <p>{b.privacy}</p>
      <a dir="ltr" href={"tel:" + phone?.replace(/[^+\d]/g, "")}>
        {phone}
      </a>
      <a href={"mailto:" + email}>{email}</a>
    </section>
  );
}
export async function BankTargets() {
  const b = await localized(bank);
  return (
    <div className="targets">
      <span className="kicker">{b.pilot}</span>
      <h2>{b.plan}</h2>
      <ul>
        {b.goals.map(([value, label]) => (
          <li key={label}>
            <strong dir="ltr">{value}</strong>
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}
type Content = typeof copy;
function Terms({ b }: { b: typeof bank }) {
  return (
    <div>
      {b.principles.map(([name, content]) => (
        <details key={name}>
          <summary>{name}</summary>
          <p>{content}</p>
        </details>
      ))}
    </div>
  );
}
export function Registration({
  id,
  c,
  email,
  row,
}: {
  id: FormKey;
  c: Content;
  email?: string;
  row?: Entry;
}) {
  const { labels: l, bank: b } = c;
  const profile = id === "register" || id === "seniors";
  return (
    <>
      {profile && <Terms b={b} />}
      <p>{b.privacy}</p>
      <p>{l.required}</p>
      <BankForm
        messages={l}
        op={row ? "edit" : "apply"}
        id={row?.id}
        disabled={!email}
        submit={row ? l.save : l.send}
      >
        <input type="hidden" name="kind" value={id} />
        <div className="bank-fields">
          <label>
            {l.email} *<input type="email" readOnly autoComplete="email" value={email || ""} />
          </label>
          {[...common, ...forms[id]].map((key) => {
            const required = !optional.includes(key);
            const type = fieldType(key);
            const selected = row?.details[key] || "";
            const props = { name: key, required, defaultValue: selected };
            const title = l[key] + (required ? " *" : " (" + l.optional + ")");
            if (Object.hasOwn(options, key)) {
              const name = key as keyof typeof options;
              const choices = options[name];
              if (key === "interests")
                return (
                  <InterestPicker
                    key={key}
                    title={title}
                    values={options.interests}
                    labels={c.options.interests}
                    editing={!!row}
                    selected={selected}
                  />
                );
              if (["locations", "services"].includes(key))
                return (
                  <fieldset className="bank-checks" key={key} data-multiple="required">
                    <legend>{title}</legend>
                    {choices.map((v, i) => (
                      <label key={v}>
                        <input
                          type="checkbox"
                          name={key}
                          value={v}
                          defaultChecked={selected.split(" · ").includes(v)}
                        />
                        {c.options[name][i]}
                      </label>
                    ))}
                  </fieldset>
                );
              return (
                <label key={key}>
                  {title}
                  <select {...props}>
                    <option value="">{l.choose}</option>
                    {choices.map((v, i) => (
                      <option value={v} key={v}>
                        {c.options[name][i]}
                      </option>
                    ))}
                  </select>
                </label>
              );
            }
            return (
              <label key={key}>
                {title}
                {type === "textarea" ? (
                  <textarea {...props} maxLength={1200} />
                ) : (
                  <input
                    {...props}
                    type={type}
                    min={type === "number" ? 1 : undefined}
                    maxLength={180}
                  />
                )}
              </label>
            );
          })}
        </div>
        {profile && <p>{b.signature}</p>}
        <label className="agree">
          <input name="consent" required type="checkbox" />
          {b.consent}
        </label>
      </BankForm>
    </>
  );
}
function Login({ l }: { l: Content["labels"] }) {
  return (
    <div className="bank-login">
      <BankForm op="login" messages={l} submit={l.sendCode}>
        <label>
          {l.email}
          <input type="email" name="email" autoComplete="email" required />
        </label>
      </BankForm>
      <BankForm op="confirm" messages={l} submit={l.confirm}>
        <label>
          {l.email}
          <input type="email" name="email" required autoComplete="email" />
        </label>
        <label>
          {l.code}
          <input
            required
            inputMode="numeric"
            name="code"
            autoComplete="one-time-code"
            pattern="[0-9]{6,10}"
          />
        </label>
      </BankForm>
    </div>
  );
}
export async function BankDetails({ id }: { id: SectionKey }) {
  const c = await localized(copy),
    { labels: l, bank: b, levels } = c;
  const lang = await getLocale();
  const link = (s: SectionKey) => (
    <Link className="text-link" href={localePath(lang, "/volunteer/" + s)}>
      {c.paths[s][0]}
    </Link>
  );
  if (id === "policies")
    return (
      <>
        <Terms b={b} />
        {link("contact")}
      </>
    );
  if (id === "recognition")
    return (
      <>
        <h2>{l.levels}</h2>
        <p>{b.pilot}</p>
        <ul className="levels">
          {levels.map(([threshold, title]) => (
            <li key={threshold}>
              <strong>{title}</strong>
              <span dir="ltr">{threshold}+ h</span>
            </li>
          ))}
        </ul>
        <p>{b.award}</p>
        {link("account")}
      </>
    );
  if (id === "impact") {
    const stats = configured ? await statistics().catch(() => null) : null;
    return (
      <>
        {stats && stats.total > 0 && (
          <>
            <h2>{b.results}</h2>
            <p>
              {l.completed} · {stats.total} &nbsp; {l.verified} · {stats.hours}
            </p>
          </>
        )}
        <BankTargets />
        {link("recognition")}
      </>
    );
  }
  if (id === "opportunities") {
    const jobs = await openings().catch(() => null);
    return (
      <>
        <h2>{l.available}</h2>
        {!jobs ? (
          <p>{l.failed}</p>
        ) : jobs.length ? (
          jobs.map((j) => (
            <article key={j.id}>
              <h3>{j.details.role}</h3>
              <p>
                {j.details.area} · {j.details.schedule} · {j.details.skills}
              </p>
            </article>
          ))
        ) : (
          <p>{b.noOpenings}</p>
        )}
        <h2>{b.planned}</h2>
        <ul className="vol-activities">
          {c.options.interests.map((s, i) => (
            <li key={s}>
              <Link
                href={localePath(lang, "/volunteer/register#activity-" + (i + 1))}
                prefetch={false}
              >
                <VolunteerIcon name={activityIcons[i]!} />
                <strong>{s}</strong>
              </Link>
            </li>
          ))}
        </ul>
        {link("register")}
      </>
    );
  }
  const user = await session();
  const alert = !configured ? (
    <div className="bank-notice">
      <p>{b.offline}</p>
      <a className="text-link" href="#bank-contact">
        {l.contact}
      </a>
    </div>
  ) : !user && id !== "verify" ? (
    <>
      <h2>{l.login}</h2>
      <p>{l.signIn}</p>
      <Login l={l} />
    </>
  ) : null;
  if (id === "verify")
    return (
      <>
        {alert}
        <BankForm op="lookup" messages={l} submit={l.check} disabled={!configured}>
          <label>
            {l.id}
            <input required name="certificate" maxLength={36} />
          </label>
        </BankForm>
      </>
    );
  if (id === "account") {
    if (!user)
      return (
        <>
          {alert}
          {!configured && (
            <>
              <ServiceProgress
                levels={levels}
                title={await localized("Your private preview")}
                verified={await localized("Example hours")}
                next={l.next}
              />
              <p>{b.award}</p>
            </>
          )}
          <BankLinks grid keys={["register", "opportunities", "verify"]} />
        </>
      );
    const rows = await inbox(user).catch(() => null);
    return (
      <>
        <BankForm op="logout" messages={l} submit={l.logout}>
          <strong>{user.email}</strong>
        </BankForm>
        {rows ? <Dashboard user={user} rows={rows} c={c} /> : <p role="alert">{l.failed}</p>}
        <BankLinks grid keys={["register", "opportunities", "verify"]} />
      </>
    );
  }
  return (
    <>
      {id === "home-care" && (
        <>
          <h2>{l.services}</h2>
          <ul className="bank-list">
            {c.options.services.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ul>
          <h3>{l.locations}</h3>
          <p>{areas.join(" · ")}</p>
          {link("assistance")}
        </>
      )}
      {alert}
      {(!configured || user) && (
        <>
          <h2>{c.paths[id][0]}</h2>
          <Registration c={c} id={id} email={user?.email} />
        </>
      )}
      {link("policies")} {link("account")}
    </>
  );
}
