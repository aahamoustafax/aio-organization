import Link from "next/link";

import { Reveal } from "@/components/motion";
import { Heading, Section } from "@/components/ui";
import type { Photo, ProgramIcon } from "@/content/types";
import { cn } from "@/lib/cn";

import { ProgramIllustration } from "./ProgramIllustration";
import { ProgramPhoto } from "./ProgramPhoto";
import { SectionIntro } from "./SectionIntro";

type ProgramRow = {
  title: string;
  summary: string;
  href: string;
  icon: ProgramIcon;
  image?: Photo;
};

type ProgramRowsProps = {
  eyebrow: string;
  title: string;
  lead: string;
  programs: ProgramRow[];
  labels: { learnMore: string };
};

/**
 * The programs as wide rows, image and text side by side, switching sides each row so the page
 * reads like a story. Phones stack the image above the text. A program without an image shows
 * its line drawing in the same spot.
 */
export function ProgramRows({ eyebrow, title, lead, programs, labels }: ProgramRowsProps) {
  return (
    <Section id="programs" tone="muted" aria-labelledby="programs-title">
      <SectionIntro id="programs-title" eyebrow={eyebrow} title={title} lead={lead} />
      <ol className="mt-12 space-y-16 lg:mt-16 lg:space-y-24">
        {programs.map((program, index) => (
          <li key={program.href}>
            <Reveal className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <div className={cn(index % 2 === 1 && "lg:order-last")}>
                <ProgramVisual program={program} />
              </div>
              <div>
                <span
                  aria-hidden="true"
                  className="font-display text-display-sm font-semibold text-accent"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Heading level={3} size="md" className="mt-2 text-primary">
                  {program.title}
                </Heading>
                <p className="mt-4 max-w-xl text-lg text-muted">{program.summary}</p>
                <Link
                  href={program.href}
                  className="mt-6 inline-block font-semibold text-accent underline-offset-4 hover:underline"
                >
                  {labels.learnMore}
                  <span className="sr-only">: {program.title}</span> →
                </Link>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function ProgramVisual({ program }: { program: ProgramRow }) {
  if (!program.image) {
    return (
      <div className="mx-auto aspect-square w-full max-w-md rounded-3xl bg-surface p-12 shadow-sm">
        <ProgramIllustration icon={program.icon} />
      </div>
    );
  }
  return (
    <ProgramPhoto image={program.image} sizes="(min-width: 1024px) 45vw, 100vw" />
  );
}
