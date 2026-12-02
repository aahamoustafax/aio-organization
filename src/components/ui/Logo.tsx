import Image from "next/image";

import { cn } from "@/lib/cn";

type LogoProps = {
  name: string;
  /** "light" for use on navy backgrounds. */
  variant?: "default" | "light";
  className?: string;
};

/**
 * The organization's emblem with its name beside it as real text. The emblem's own curved name is
 * unreadable at header size, so these flat SVGs leave it out (the full logo is `logo-full.svg`).
 * The text names the link, so the image is decorative. On navy the emblem's navy parts turn white.
 */
export function Logo({ name, variant = "default", className }: LogoProps) {
  const onNavy = variant === "light";
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <Image
        src={onNavy ? "/images/logo-white.svg" : "/images/logo.svg"}
        alt=""
        width={566}
        height={576}
        // Smaller in the header, larger on navy (the footer).
        className={cn("w-auto shrink-0", onNavy ? "h-16" : "h-12 sm:h-14")}
      />
      <span
        className={cn(
          // One line: smaller on phones so it fits beside the menu button.
          "font-display leading-tight font-semibold whitespace-nowrap",
          onNavy ? "text-lg text-on-primary" : "text-sm text-primary sm:text-base",
        )}
      >
        {name}
      </span>
    </span>
  );
}
