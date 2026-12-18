"use client";

import Link from "next/link";
import { useId, useRef, useState, type MouseEvent } from "react";

import { buttonClasses, type ButtonStyle } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

/** UI strings of the popup: its navy heading band, the close button and the form's title. */
export type DonationLabels = {
  eyebrow: string;
  title: string;
  lead: string;
  close: string;
  frame: string;
};

type DonateButtonProps = ButtonStyle & {
  /** The Donate page. Followed without JavaScript, with a modifier key, or with no form. */
  href: string;
  label: string;
  /** The provider's donation form (ADR 0016). Without one, the button is a plain link. */
  formUrl?: string;
  labels: DonationLabels;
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
  const id = useId();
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
        aria-labelledby={`${id}-title`}
        onClose={onClose}
        // A click on the backdrop lands on the dialog itself: close, as popups usually do.
        onClick={(event) => event.target === event.currentTarget && dialogRef.current?.close()}
        className="m-auto h-[min(94dvh,54rem)] max-h-none w-[min(100%-1.5rem,32rem)] max-w-none overflow-hidden rounded-2xl bg-surface p-0 text-foreground shadow-2xl backdrop:bg-primary/60"
      >
        <div className="flex h-full flex-col">
          {/* The site's own heading band, so the provider's form sits inside AIO's design. */}
          <div className="relative shrink-0 bg-primary px-5 py-4 text-on-primary sm:px-6 sm:py-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-brand-sky uppercase">
              {labels.eyebrow}
            </p>
            <h2
              id={`${id}-title`}
              className="mt-1 pr-10 font-display text-xl font-semibold sm:mt-1.5 sm:text-2xl"
            >
              {labels.title}
            </h2>
            {/* Phones keep the band short, so the form gets the room. */}
            <p className="mt-1 hidden text-sm text-on-primary/85 sm:block">{labels.lead}</p>
            <span
              aria-hidden="true"
              className="mt-3 hidden h-1 w-14 rounded-full bg-linear-to-r from-brand-sky to-cta sm:block"
            />
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={labels.close}
              className="absolute top-3 right-3 rounded-full p-2 text-on-primary hover:bg-on-primary/10"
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
