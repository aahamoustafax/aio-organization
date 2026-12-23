import { redirect } from "next/navigation";
import { getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/paths";
export default async function Page() {
  redirect(localePath(await getLocale(), "/donate"));
}
