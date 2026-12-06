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
 * logo, stars and curved name included, small (owner, 2026-12-06); its curved name is too small to
 * read there, so the text beside it carries the name. The text names the link, so the image is
 * decorative. On navy the emblem alone is used, with its navy parts in white.
 */
export function Logo({ name, variant = "default", className }: LogoProps) {
  const onNavy = variant === "light";
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <Image
        src={onNavy ? "/images/logo-white.svg" : "/images/logo-full.svg"}
        alt=""
        width={onNavy ? 566 : 812}
        height={onNavy ? 576 : 715}
        // Smaller in the header, larger on navy (the style guide; the footer shows the full logo).
        className={cn("w-auto shrink-0", onNavy ? "h-16" : "h-16 sm:h-20")}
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
