import Image from "next/image";

import { cn } from "@/lib/cn";

type LogoProps = {
  name: string;
  /** "light" for use on navy backgrounds. */
  variant?: "default" | "light";
  className?: string;
};

/**
 * The organization's logo with its name beside it as real text. The header shows the full round
 * logo small (owner, 2026-12-06); its curved name is too small to read there, so the text beside it
 * carries the name. The text names the link, so the image is decorative. The logo sits on its own
 * white disc, so the same file works on navy (ADR 0015).
 */
export function Logo({ name, variant = "default", className }: LogoProps) {
  const onNavy = variant === "light";
  return (
    <span className={cn("aio-logo flex items-center gap-2", className)}>
      <Image
        src="/images/logo-final.png"
        alt=""
        width={640}
        height={640}
        // Smaller in the header, larger on navy (the style guide; the footer shows the full logo).
        className={cn("w-auto shrink-0", onNavy ? "h-16" : "h-14 sm:h-16")}
      />
      <span
        className={cn(
          // Compact wordmark beside the emblem.
          "font-sans leading-tight font-bold",
          onNavy ? "text-lg text-on-primary" : "text-primary",
        )}
      >
        {name}
      </span>
    </span>
  );
}
