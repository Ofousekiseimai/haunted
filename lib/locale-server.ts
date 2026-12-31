import { headers } from "next/headers";

import { DEFAULT_LOCALE, LOCALE_HEADER, type Locale } from "./locale";

/** The language of the requested address (see proxy.ts). */
export async function getRequestLocale(): Promise<Locale> {
  return (await headers()).get(LOCALE_HEADER) === "en" ? "en" : DEFAULT_LOCALE;
}
