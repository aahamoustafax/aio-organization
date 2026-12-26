import { HealthPortraits } from "../motion/HealthPortraits";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui";
import { getDictionary, getLocale, localized } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/paths";
import { bank, paths, type SectionKey } from "@/lib/content";
import { Mark } from "./Mark";

export async function HealthFeatures() {
  const lang = await getLocale();
  const [medical, home] = await localized(bank.features);
  const { nav, stories } = await getDictionary();
  const slides = [
    {
      image: "/images/health-clinic.webp",
      title: nav.health,
      href: localePath(lang, "/our-work#healthcare"),
    },
    {
      image: "/images/health-learning.webp",
      title: nav.training,
      href: localePath(lang, "/our-work#medical-education"),
    },
    {
      image: "/images/health-home.webp",
      title: nav.care,
      href: localePath(lang, "/volunteer/home-care"),
    },
  ];
  return (
    <>
      {[medical, home].map(
        (item, i) =>
          item && (
            <section key={i} className="bank-band" id={i ? "home-care" : "medical-services"}>
              <Container>
                {i ? (
                  <Image src="/images/companionship.webp" width={768} height={512} alt="" />
                ) : (
                  <HealthPortraits slides={slides} pause={stories.pause} play={stories.play} />
                )}
                <div>
                  <span className="kicker">{item[0]}</span>
                  <h2>{item[1]}</h2>
                  <p>{item[2]}</p>
                  <Link
                    href={localePath(lang, i ? "/volunteer/home-care" : "/our-work#healthcare")}
                    className="text-link"
                  >
                    {item[3]}
                  </Link>
                </div>
              </Container>
            </section>
          ),
      )}
    </>
  );
}
export async function VolunteerFeature() {
  const lang = await getLocale(),
    b = await localized(bank);
  const { campaign } = await getDictionary();
  const list = await localized(paths);
  return (
    <section className="bank-band" id="hamilton">
      <Container>
        <Image src="/images/harvest.webp" width={768} height={512} alt="" />
        <div>
          <span className="kicker">{b.pilot}</span>
          <h2>{b.title}</h2>
          <p>{b.welcome}</p>
          <div className="bank-links">
            <Link href={localePath(lang, "/volunteer/register")}>
              <Mark name="heart" />
              {list.register[0]}
            </Link>
            <Link href={localePath(lang, "/volunteer")}>
              <Mark name="people" />
              {campaign.more}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
export async function BankLinks({ keys, grid = false }: { keys: SectionKey[]; grid?: boolean }) {
  const lang = await getLocale(),
    list = await localized(paths);
  return (
    <div className={grid ? "bank-cards" : "bank-links"}>
      {keys.map((key, i) => (
        <Link key={key} href={localePath(lang, "/volunteer/" + key)}>
          {grid && (
            <Mark
              name={
                key === "assistance"
                  ? "hand"
                  : key === "register"
                    ? "heart"
                    : key === "contact"
                      ? "mail"
                      : i % 2
                        ? "people"
                        : "pin"
              }
              size={28}
            />
          )}
          <strong>{list[key][0]}</strong>
          {grid && <p>{list[key][1]}</p>}
        </Link>
      ))}
    </div>
  );
}
