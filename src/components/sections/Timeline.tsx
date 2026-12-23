import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/paths";
import { localized } from "@/i18n/dictionaries";
import { plan as projectPlan } from "@/lib/content";
export async function Timeline({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const plan = await localized(projectPlan);
  return (
    <div className="tool timeline">
      {plan.quarters.map(([dates, title, body]) => (
        <section key={dates}>
          <span className="kicker">{dates}</span>
          <div>
            <h2>{title}</h2>
            <p>{body}</p>
          </div>
        </section>
      ))}
      <section id="events">
        <div>
          <h2>{plan.events}</h2>
          <figure>
            <div className="archive-picture">
              <Image
                src="/images/supplies.webp"
                fill
                sizes="(min-width:850px) 355px, 90vw"
                alt=""
              />
            </div>
            <figcaption className="mt-2 text-sm text-muted">{dict.nav.food}</figcaption>
          </figure>
        </div>
        <div>
          <p>{plan.notice}</p>
          <Link className="text-link" href={localePath(locale, "/volunteer")}>
            {dict.campaign.volunteer}
          </Link>
        </div>
      </section>
      <section>
        <h2>{plan.reports}</h2>
        <div>
          <p>{plan.review}</p>
          <Link className="text-link" href={localePath(locale, "/about/governance")}>
            {dict.nav.governance}
          </Link>
        </div>
      </section>
    </div>
  );
}
