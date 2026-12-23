import { checkoutMode } from "@/lib/donations/stripe";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Appeals } from "@/components/sections/Appeals";
import { GiftPlanner } from "@/components/sections/GiftPlanner";
import { Container } from "@/components/ui";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath, localizeHrefs } from "@/i18n/paths";
import { campaign as c, getSite } from "@/lib/content";
export async function generateMetadata(): Promise<Metadata> {
  return { alternates: { canonical: localePath(await getLocale(), "/") } };
}
export default async function HomePage() {
  const [locale, dict, site] = await Promise.all([getLocale(), getDictionary(), getSite()]);
  const path = (s: string) => localePath(locale, s);
  const { campaign: ui, nav } = dict;
  return (
    <div className="campaign">
      <Appeals
        slides={localizeHrefs(locale, c.slides)}
        labels={{
          titles: [nav.donate, ui.learn, ui.partner],
          help: nav.help,
          helpPath: path("/get-help"),
          dots: ui.dots,
        }}
      />
      <Container>
        {site.email && <GiftPlanner mode={checkoutMode()} copy={dict.giving} email={site.email} />}
      </Container>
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
      <section className="priorities">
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
          <Link className="text-link" href={path("/impact")}>
            {ui.plan}
          </Link>
        </Container>
      </section>
    </div>
  );
}
