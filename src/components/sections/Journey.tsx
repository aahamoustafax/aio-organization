import Image from "next/image";
import { getDictionary, getLocale, localized } from "@/i18n/dictionaries";
import { journey } from "@/lib/content";
import { Container } from "../ui";
import { WorldMap } from "../motion/WorldMap";
import { Mark } from "./Mark";

export async function Locations() {
  const [c, locale] = await Promise.all([localized(journey), getLocale()]);
  return (
    <section className="where" id="where-we-work" aria-labelledby="where-heading">
      <Container>
        <h2 id="where-heading">{c.map}</h2>
        <WorldMap places={c.places} locale={locale} />
      </Container>
    </section>
  );
}

export async function DonationJourney() {
  const [c, dict] = await Promise.all([localized(journey), getDictionary()]);
  return (
    <section className="journey" id="donation-journey" aria-labelledby="journey-heading">
      <Container>
        <div>
          <span className="kicker">{c.example}</span>
          <h2 id="journey-heading">{c.title}</h2>
          <div className="journey-steps">
            {c.stages.map((stage, i) => (
              <details name="donation-stage" key={stage.photo} open={i === 0}>
                <summary>
                  <span dir="ltr">0{i + 1}</span>
                  {stage.title}
                  <i aria-hidden="true" />
                </summary>
                <p>{stage.text}</p>
              </details>
            ))}
          </div>
          <a href="#gift" className="journey-give">
            <Mark name="heart" />
            {dict.nav.donate}
          </a>
        </div>
        <div className="journey-scene" aria-hidden="true">
          {c.stages.map((stage) => (
            <Image
              key={stage.photo}
              alt=""
              src={stage.photo}
              fill
              sizes="(min-width: 860px) 42vw, 92vw"
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
