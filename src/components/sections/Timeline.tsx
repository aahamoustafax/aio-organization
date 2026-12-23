import { MissionButton } from "./MissionButton";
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
      <div className="annual-action">
        <MissionButton locale={locale} label={dict.campaign.supportMission} />
      </div>
      <section id="events">
        <h2>{plan.events}</h2>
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
