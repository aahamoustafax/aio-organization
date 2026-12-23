import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/paths";
import { Mark } from "./Mark";

export function MissionButton({ locale, label }: { locale: Locale; label: string }) {
  return (
    <Link className="aio-button mission-button" href={localePath(locale, "/donate#gift")}>
      <Mark name="heart" size={20} />
      <span>{label}</span>
    </Link>
  );
}
