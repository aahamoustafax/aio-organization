"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef, type FormEvent } from "react";
import { sendContactMessage } from "@/actions/contact";
import type { Pathway, HelpCopy } from "@/content/community";
import type { Dictionary } from "@/i18n/dictionaries";

type Props = {
  kind: string;
  pathway?: Pathway;
  copy: Dictionary["enquiry"];
  help: HelpCopy;
  email: string;
  privacy: string;
  canSend: boolean;
  initial: number;
};
export function EnquiryForm({
  kind,
  pathway: p,
  copy: c,
  help,
  email,
  privacy,
  canSend,
  initial,
}: Props) {
  const [lang, setLang] = useState(initial);
  const [choice, setChoice] = useState(0);
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const since = useRef(0);
  const result = useRef<HTMLDivElement>(null);
  const h = help[lang]!;
  const options = p?.choices ?? h.choices;
  useEffect(() => {
    since.current = Date.now();
    if (p) return;
    const sync = () => {
      const index = ["#medical", "#food", "#family"].indexOf(location.hash);
      if (index >= 0) {
        setChoice(index);
        document.getElementById("support-form")?.scrollIntoView();
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [p]);
  useEffect(() => {
    if (draft || status === "sent") result.current?.focus();
  }, [draft, status]);
  async function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (data.get("website") || !data.get("consent")) return;
    const topic = p?.choices[choice] ?? help[0]!.choices[choice];
    const rows = [
      topic,
      h.lang,
      ...["name", "email"].map((k) => String(data.get(k))),
      ...(p
        ? p.fields.map((f, i) => f + " · " + data.get("extra" + i))
        : [h.applicants[Number(data.get("for"))]]),
      p ? c.consent : h.consent,
      ...(kind === "volunteer" ? [c.code] : []),
    ];
    const message = rows.join("\n");
    if (canSend) {
      setStatus("sending");
      data.set("topic", kind === "partner" || kind === "volunteer" ? kind : "other");
      data.set("message", message);
      data.set("startedAt", String(since.current));
      try {
        const res = await sendContactMessage({ status: "idle" }, data);
        if (res.status === "success") {
          setStatus("sent");
          return;
        }
      } catch {
        // Fall back to an email draft without logging visitor details.
      }
      setStatus("failed");
    }
    setDraft(message);
  }
  return (
    <section className="tool" id="support-form">
      {!p && (
        <div className="switcher languages" role="group" aria-label={c.language}>
          {c.languages.map((label, i) => (
            <button
              type="button"
              key={label}
              lang={help[i]!.lang}
              aria-pressed={lang === i}
              disabled={status === "sending"}
              onClick={() => {
                setLang(i);
                setDraft("");
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <div
        lang={h.lang}
        dir={lang || ["ar", "ur"].includes(h.lang) ? "rtl" : "ltr"}
        className="duo"
      >
        <div>
          {p ? (
            <>
              <div className={kind === "partner" ? "frame meeting" : "frame"}>
                <Image src={p.photo} fill alt="" sizes="(min-width:800px) 570px,100vw" />
              </div>
              <h2>{p.heading}</h2>
              <p>{p.body}</p>
              <p>{p.note}</p>
            </>
          ) : (
            <>
              <h2>{h.title}</h2>
              <p>{h.process}</p>
              <p>{h.notice}</p>
              <p className="warning">{h.emergency}</p>
            </>
          )}
        </div>
        <div>
          <form
            hidden={!!draft || status === "sent"}
            onSubmit={prepare}
            className="enquiry"
            method="post"
          >
            <fieldset disabled={status === "sending"}>
              <label>
                {p?.label ?? h.label}
                <span className="choice">
                  <select value={choice} onChange={(e) => setChoice(Number(e.target.value))}>
                    {options.map((v, i) => (
                      <option key={v} value={i}>
                        {v}
                      </option>
                    ))}
                  </select>
                  <span aria-hidden="true">⌄</span>
                </span>
              </label>
              {!p && (
                <label>
                  {h.who}
                  <span className="choice">
                    <select name="for">
                      {h.applicants.map((a, i) => (
                        <option value={i} key={a}>
                          {a}
                        </option>
                      ))}
                    </select>
                    <span aria-hidden="true">⌄</span>
                  </span>
                </label>
              )}
              <label>
                {p ? c.name : h.name}
                <span className="field">
                  <input
                    name="name"
                    minLength={2}
                    maxLength={80}
                    required
                    autoComplete="name"
                    pattern=".*\S.*"
                  />
                </span>
              </label>
              <label>
                {p ? c.email : h.email}
                <span className="field">
                  <input
                    name="email"
                    type="email"
                    maxLength={160}
                    required
                    autoComplete="email"
                    dir="ltr"
                  />
                </span>
              </label>
              <input tabIndex={-1} aria-hidden="true" hidden name="website" autoComplete="off" />
              {p && (
                <>
                  <p>
                    {c.safety} {p.fields.length > 0 && c.details}
                  </p>
                  {p.fields.map((field, i) => (
                    <label key={field}>
                      {field}
                      <span className="field">
                        <input name={"extra" + i} maxLength={120} />
                      </span>
                    </label>
                  ))}
                </>
              )}
              {kind === "volunteer" && (
                <label className="check">
                  <input type="checkbox" required />
                  {c.code}
                </label>
              )}
              <label className="check">
                <input type="checkbox" name="consent" required />
                {p ? c.consent : h.consent}
              </label>
              <Link href={privacy} className="text-link">
                {c.privacy}
              </Link>
              <button type="submit" className="aio-button">
                {status === "sending" ? c.sending : canSend ? h.send : h.draft}
              </button>
            </fieldset>
          </form>
          <div ref={result} tabIndex={-1} role="status">
            {status === "sent" ? (
              <p>{h.success}</p>
            ) : (
              draft && (
                <div className="enquiry">
                  {status === "failed" && <p>{c.fallback}</p>}
                  <p>{h.review}</p>
                  <strong>{email}</strong>
                  <p className="whitespace-pre-line">{draft}</p>
                  <a
                    className="aio-button"
                    href={`mailto:${email}?subject=${encodeURIComponent(options[choice]!)}&body=${encodeURIComponent(draft)}`}
                  >
                    {h.open}
                  </a>
                  <button
                    className="edit"
                    onClick={() => {
                      setDraft("");
                      setStatus("idle");
                    }}
                  >
                    {c.edit}
                  </button>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
