import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui";
import { getLocale, localized } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/paths";
import { bank, paths, type SectionKey } from "@/lib/content";
import { Mark } from "./Mark";

export async function HealthFeatures() {
  const lang = await getLocale();
  const [medical, home] = await localized(bank.features);
  return (
    <>
      {[medical, home].map(
        (item, i) =>
          item && (
            <section key={i} className="bank-band" id={i ? "home-care" : "medical-services"}>
              <Container>
                <Image
                  src={i ? "/images/companionship.webp" : "/images/equipment.webp"}
                  width={768}
                  height={512}
                  alt=""
                />
                <div>
                  <span className="kicker">{item[0]}</span>
                  <h2>{item[1]}</h2>
                  <p>{item[2]}</p>
                  <Link
                    href={localePath(lang, i ? "/volunteer/home-care" : "/our-work#healthcare")}
                    className="text-link"
                  >
                    {item[3]} <span aria-hidden="true">→</span>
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
  return (
    <section className="bank-band" id="hamilton">
      <Container>
        <Image src="/images/packing-day.webp" width={1536} height={1024} alt="" />
        <div>
          <span className="kicker">{b.pilot}</span>
          <h2>
            <Link href={localePath(lang, "/volunteer")}>{b.title}</Link>
          </h2>
          <p>{b.welcome}</p>
          <BankLinks
            keys={[
              "register",
              "assistance",
              "organizations",
              "students",
              "recognition",
              "impact",
              "contact",
            ]}
          />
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
          <strong>
            {list[key][0]} <span aria-hidden="true">↗</span>
          </strong>
          {grid && <p>{list[key][1]}</p>}
        </Link>
      ))}
    </div>
  );
}
