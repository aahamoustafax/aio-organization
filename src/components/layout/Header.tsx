import Link from "next/link";

import { AlertBanner, ButtonLink, Container, Logo } from "@/components/ui";
import type { Site } from "@/content/types";
import type { Dictionary } from "@/i18n/dictionaries";
import { donationFormUrl } from "@/lib/donations";
import type { Navigation } from "@/lib/navigation";

import { DesktopNav } from "./DesktopNav";
import { DonateButton } from "./DonateButton";
import { MobileNav } from "./MobileNav";

type HeaderProps = {
  site: Site;
  navigation: Navigation;
  homeHref: string;
  dict: Dictionary;
};

/** Sticky site header. Server-rendered; only the menus are interactive (client) components. */
export function Header({ site, navigation, homeHref, dict }: HeaderProps) {
  const formUrl = donationFormUrl(site.donationForm);

  return (
    <>
      {site.alert && <AlertBanner label={dict.site.announcement} {...site.alert} />}
      {/* Frosted glass: content scrolling underneath shows through, softly blurred. Measured: scrolling
          stays at 60fps with it (2026-10-07). */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <Container className="flex h-24 items-center justify-between gap-4">
          <Link href={homeHref} className="shrink-0 rounded-lg">
            <Logo name={site.name} />
          </Link>

          <DesktopNav label={dict.nav.label} items={navigation.main} />

          <div className="flex items-center gap-2">
            {/* Visibility lives on wrappers: primitives own their display style (see src/lib/cn.ts). */}
            <div className="hidden xl:block">
              <ButtonLink href={navigation.partner.href} variant="outline" className="text-primary">
                {navigation.partner.label}
              </ButtonLink>
            </div>
            <div className="hidden sm:block">
              <DonateButton
                href={navigation.donate.href}
                label={navigation.donate.label}
                formUrl={formUrl}
                labels={dict.donation}
              />
            </div>
            <MobileNav
              navigation={navigation}
              siteName={site.name}
              donation={{ formUrl, labels: dict.donation }}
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
