import { CommunityRibbon } from "@/components/motion/CommunityRibbon";
import Link from "next/link";
import { LanguagePicker } from "./LanguagePicker";
import type { Locale } from "@/i18n/config";

import { Mark } from "@/components/sections/Mark";
import { AlertBanner, Container, Logo } from "@/components/ui";
import type { Site } from "@/content/types";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Navigation } from "@/lib/navigation";

import { DesktopNav } from "./DesktopNav";
import { MobileNav } from "./MobileNav";

type HeaderProps = {
  site: Site;
  navigation: Navigation;
  homeHref: string;
  dict: Dictionary;
  locale: Locale;
};

/** Sticky site header. Server-rendered; only the menus are interactive (client) components. */
export function Header({ site, navigation, homeHref, dict, locale }: HeaderProps) {
  return (
    <>
      {site.alert && <AlertBanner label={dict.site.announcement} {...site.alert} />}
      <div className="aio-top">
        <Container>
          <div>
            {site.email && (
              <a href={`mailto:${site.email}`}>
                <Mark name="mail" size={16} />
                {site.email}
              </a>
            )}
            {site.phone && (
              <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>
                <Mark name="phone" size={15} />
                <bdi dir="ltr">{site.phone}</bdi>
              </a>
            )}
          </div>
          <div>
            <Link href={homeHref + "/volunteer"}>
              <Mark name="people" size={16} />
              {dict.nav.volunteer}
            </Link>
            <LanguagePicker label={dict.site.language} locale={locale} />
          </div>
        </Container>
      </div>
      <CommunityRibbon labels={dict.ribbon} plan={homeHref + "/impact"} />
      <header className="aio-head sticky top-0 z-40 bg-surface">
        <Container className="flex items-center justify-between gap-2">
          <Link href={homeHref} className="shrink-0 rounded-lg">
            <Logo name={site.name} />
          </Link>

          <DesktopNav label={dict.nav.label} items={navigation.main} />

          <div className="flex items-center gap-2">
            <Link className="aio-button" href={navigation.donate.href}>
              <Mark name="heart" size={19} />
              {navigation.donate.label}
            </Link>
            <MobileNav
              navigation={navigation}
              siteName={site.name}
              labels={{
                menu: dict.nav.menu,
                openMenu: dict.nav.openMenu,
                closeMenu: dict.nav.closeMenu,
                nav: dict.nav.label,
              }}
            />
          </div>
        </Container>
      </header>
    </>
  );
}
