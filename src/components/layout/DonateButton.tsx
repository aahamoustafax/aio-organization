"use client";

import Link from "next/link";
import { useRef, useState, type MouseEvent } from "react";

import { buttonClasses, type ButtonStyle } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

type DonateButtonProps = ButtonStyle & {
  /** The Donate page. Followed without JavaScript, with a modifier key, or with no form. */
  href: string;
  label: string;
  /** The provider's donation form (ADR 0016). Without one, the button is a plain link. */
  formUrl?: string;
  labels: { close: string; frame: string };
  className?: string;
};

/**
 * Donate button that opens the donation form in a popup over the current page, so donors never
 * leave the site. The form, with cards, Apple Pay and Google Pay, is served by the provider inside
 * an iframe: no payment details touch this site. Native <dialog> gives focus trapping, Escape to
 * close and an inert page behind it. The iframe loads on first open, not with every page.
 */
export function DonateButton({
  href,
  label,
  formUrl,
  labels,
  variant = "cta",
  size,
  className,
}: DonateButtonProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lockedScroll = useRef(false);
  const [loaded, setLoaded] = useState(false);
  const classes = cn(buttonClasses({ variant, size }), className);

  if (!formUrl) {
    return (
      <Link href={href} className={classes}>
        {label}
      </Link>
    );
  }

  const open = (event: MouseEvent<HTMLAnchorElement>) => {
    // Let a new-tab or new-window click go to the Donate page as usual.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setLoaded(true);
    // The mobile menu may already have locked scrolling; only undo what this popup did.
    const root = document.documentElement;
    lockedScroll.current = !root.classList.contains("overflow-hidden");
    root.classList.add("overflow-hidden");
    dialogRef.current?.showModal();
  };

  const onClose = () => {
    if (lockedScroll.current) document.documentElement.classList.remove("overflow-hidden");
  };

  return (
    <>
      <a href={href} onClick={open} aria-haspopup="dialog" className={classes}>
        {label}
      </a>
      <dialog
        ref={dialogRef}
        aria-label={labels.frame}
        onClose={onClose}
        // A click on the backdrop lands on the dialog itself: close, as popups usually do.
        onClick={(event) => event.target === event.currentTarget && dialogRef.current?.close()}
        className="m-auto h-[min(92dvh,52rem)] max-h-none w-[min(100%-1.5rem,32rem)] max-w-none overflow-hidden rounded-2xl bg-surface p-0 text-foreground shadow-2xl backdrop:bg-primary/60"
      >
        <div className="flex h-full flex-col">
          <div className="flex shrink-0 justify-end p-2">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={labels.close}
              className="rounded-full p-2 text-primary hover:bg-surface-muted"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6">
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
          {loaded && (
            <iframe
              src={formUrl}
              title={labels.frame}
              // Apple Pay and Google Pay inside an iframe need the Payment Request permission.
              allow="payment"
              className="w-full flex-1 border-0"
            />
          )}
        </div>
      </dialog>
    </>
  );
}
