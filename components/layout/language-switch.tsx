"use client";

import { usePathname } from "next/navigation";

import { getNextLocale, localizePath, stripLocale, type Locale } from "@/lib/locale";

type LanguageSwitchProps = {
  initialLocale: Locale;
  variant?: "desktop" | "mobile";
};

/**
 * A plain link to the same page in the other language. Not a client-side
 * navigation: <html lang>, masthead and footer all have to change with it.
 */
export function LanguageSwitch({ initialLocale, variant = "desktop" }: LanguageSwitchProps) {
  const target = getNextLocale(initialLocale);
  const href = localizePath(stripLocale(usePathname()), target);

  const variantClasses = variant === "mobile" ? "w-full justify-center bg-n-7" : "";

  return (
    <a
      href={href}
      hrefLang={target}
      className={`inline-flex items-center gap-2 rounded-full border border-n-6 px-3 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-n-1 transition hover:border-[var(--rule-mid)] hover:text-[var(--ember-text)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ember-text)] ${variantClasses}`}
      aria-label={target === "en" ? "Read this page in English" : "Διάβασε τη σελίδα στα ελληνικά"}
    >
      <span>{initialLocale.toUpperCase()}</span>
      <span className="text-n-4">/</span>
      <span className="text-n-3">{target.toUpperCase()}</span>
    </a>
  );
}
