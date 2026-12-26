import Image from "next/image";
import Link from "next/link";
import { getDictionary, getLocale, localized } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/paths";
import { paths, type SectionKey } from "@/lib/content";
import { VolunteerIcon } from "./VolunteerIcon";
import { VolunteerShelf } from "./VolunteerShelf";

const catalogue = {
  register: [1, "harvest"],
  opportunities: [1, "outreach"],
  assistance: [2, "supplies"],
  organizations: [2, "delivery"],
  students: [1, "medical-training"],
  seniors: [1, "companionship"],
  "home-care": [2, "health-home"],
  contact: [2, "orientation"],
  account: [3],
  recognition: [3],
  verify: [3],
  policies: [3],
  impact: [3],
} satisfies Record<SectionKey, [number, string?]>;
export function CategoryCard({
  item,
  href,
  title,
  description,
}: {
  item: SectionKey;
  href: string;
  title: string;
  description?: string;
}) {
  const photo = catalogue[item][1];
  return (
    <Link
      className="vol-card"
      data-section={item}
      href={href}
      prefetch={false}
      aria-label={title}
      title={description}
    >
      {photo && (
        <span className="vol-photo">
          <Image
            src={"/images/" + photo + ".webp"}
            alt=""
            fill
            sizes="(min-width: 1150px) 300px, (min-width: 900px) 25vw, 48vw"
          />
        </span>
      )}
      <span className="vol-medallion">
        <VolunteerIcon name={item} />
      </span>
      <strong>{title}</strong>
    </Link>
  );
}

export async function BankLinks({
  keys,
  grid = false,
  filter = false,
}: {
  keys: SectionKey[];
  grid?: boolean;
  filter?: boolean;
}) {
  const [lang, list, dict] = await Promise.all([getLocale(), localized(paths), getDictionary()]);
  const url = (key: SectionKey) => localePath(lang, "/volunteer/" + key);
  if (!grid)
    return (
      <div className="bank-links">
        {keys.map((key) => (
          <Link key={key} href={url(key)}>
            <VolunteerIcon name={key} />
            <strong>{list[key][0]}</strong>
          </Link>
        ))}
      </div>
    );
  const items = (
    filter ? (Object.keys(catalogue) as SectionKey[]).filter((k) => keys.includes(k)) : keys
  ).map((key) => ({
    id: key,
    group: catalogue[key][0],
    card: (
      <CategoryCard item={key} href={url(key)} title={list[key][0]!} description={list[key][1]} />
    ),
  }));
  if (!filter)
    return (
      <div className="bank-cards vol-quick">
        {items.map((item) => (
          <div key={item.id}>{item.card}</div>
        ))}
      </div>
    );
  return (
    <VolunteerShelf
      labels={[
        dict.footer.howWeWork,
        dict.nav.volunteer,
        dict.nav.help,
        await localized("Resources"),
      ]}
      items={items}
    />
  );
}
