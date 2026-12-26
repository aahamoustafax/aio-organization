"use client";
import { useActionState, type ReactNode } from "react";
import { bankAction } from "@/actions/bank";
import type { labels } from "@/content/bank";
type Messages = Pick<typeof labels, "ok" | "unknown" | "valid" | "failed" | "sent" | "loading">;
export function BankForm({
  op,
  id,
  children,
  messages: m,
  submit,
  disabled = false,
}: {
  op: string;
  id?: string;
  children?: ReactNode;
  messages: Messages;
  submit: string;
  disabled?: boolean;
}) {
  const [result, action, pending] = useActionState(bankAction, null);
  return (
    <form
      action={action}
      className="bank-form"
      onSubmit={(event) => {
        for (const group of event.currentTarget.querySelectorAll<HTMLFieldSetElement>(
          "[data-multiple]",
        )) {
          if (!group.querySelector(":checked")) {
            event.preventDefault();
            const box = group.querySelector("input")!;
            box.required = true;
            box.reportValidity();
            box.required = false;
            return;
          }
        }
      }}
    >
      <input type="hidden" name="op" value={op} />
      {id && <input type="hidden" name="id" value={id} />}
      <fieldset disabled={disabled}>
        {children}
        <button type="submit" className="aio-button" disabled={pending}>
          {pending ? m.loading : submit}
        </button>
      </fieldset>
      <p aria-live="polite" role="status">
        {result && !pending && (
          <strong>
            {m[result.message]} {result.detail}
          </strong>
        )}
      </p>
    </form>
  );
}
