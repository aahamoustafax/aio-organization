import { checkoutMode } from "@/lib/donations/stripe";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CommunityPhotos } from "@/components/motion/CommunityPhotos";
import { Kindness } from "@/components/sections/Kindness";
import { MissionButton } from "@/components/sections/MissionButton";
import { Tracker } from "@/components/sections/Tracker";
import { GiftPlanner } from "@/components/sections/GiftPlanner";
import { Container } from "@/components/ui";
import { getDictionary, getLocale, localized } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/paths";
import { campaign, getSite, photos, plan, wishes } from "@/lib/content";
export async function generateMetadata(): Promise<Metadata> {
  return { alternates: { canonical: localePath(await getLocale(), "/") } };
}
export default async function HomePage() {
  const [locale, dict, site] = await Promise.all([getLocale(), getDictionary(), getSite()]);
  const { c, slides, quarterPlan, messages } = await localized({
    c: campaign,
    slides: photos,
    quarterPlan: plan,
    messages: wishes,
  });
  const path = (s: string) => localePath(locale, s);
  const { campaign: ui, nav } = dict;
  return (
    <div className="campaign">
      {site.email && c.slides[0] && (
        <GiftPlanner
          mode={checkoutMode()}
          copy={dict.giving}
          email={site.email}
          frame={{
            slide: { ...c.slides[0], href: path(c.slides[0].href) },
            labels: {
              donate: nav.donate,
              help: nav.help,
              helpPath: path("/get-help"),
            },
          }}
        />
      )}
      <CommunityPhotos photos={slides} copy={dict.stories} />
      <section className="programs" aria-labelledby="program-title">
        <Container>
          <div className="section-heading">
            <div>
              <span className="kicker">{c.eyebrow}</span>
              <h2 id="program-title">{c.title}</h2>
            </div>
            <Link className="text-link" href={path("/our-work")}>
              {ui.explore}
            </Link>
          </div>
          <ul>
            {c.programs.map((item) => (
              <li key={item.title}>
                <Link href={path(item.href)}>
                  <div className="frame">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(min-width: 900px) 405px, (min-width:600px) 50vw, 100vw"
                    />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="text-link">
                    {ui.learn}
                    <span className="sr-only"> · {item.title}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <section className="support">
        <Container>
          <div>
            <span className="kicker">{nav.help}</span>
            <h2>{c.help}</h2>
            <p>{c.helpLead}</p>
          </div>
          <div>
            {c.needs.map((need, i) => (
              <Link key={need} href={path("/get-help#" + ["medical", "food", "family"][i])}>
                {need}
              </Link>
            ))}
          </div>
        </Container>
      </section>
      {site.email && <Kindness wishes={messages} copy={dict.stories} email={site.email} />}
      <section className="invite">
        <Container>
          <div className="frame">
            <Image src="/images/packing.webp" fill sizes="(min-width: 900px) 600px,100vw" alt="" />
          </div>
          <div>
            <span className="kicker">{c.team}</span>
            <h2>{c.invite}</h2>
            <p>{c.teamBody}</p>
            <div className="story-actions">
              <Link className="aio-button" href={path("/volunteer")}>
                {ui.volunteer}
              </Link>
              <Link className="text-link" href={path("/partner")}>
                {ui.partner}
              </Link>
            </div>
          </div>
        </Container>
      </section>
      <section className="priorities" id="progress">
        <Container>
          <span className="kicker">{nav.impact}</span>
          <h2>{c.plan}</h2>
          <p>{c.planLead}</p>
          <ul>
            {c.goals.map(([number, label]) => (
              <li key={label}>
                <strong>{number}</strong>
                {label}
              </li>
            ))}
          </ul>
          <Tracker plan={quarterPlan} copy={dict.stories} governance={path("/about/governance")} />
          <div className="plan-actions">
            <Link className="text-link" href={path("/impact")}>
              {ui.plan}
            </Link>
            <MissionButton locale={locale} label={ui.supportMission} />
          </div>
        </Container>
      </section>
    </div>
  );
}
