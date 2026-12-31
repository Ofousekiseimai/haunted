import Link from "@/components/ui/locale-link";
import type { MapArticle } from "@/lib/maps";
import type { Locale } from "@/lib/locale";

/**
 * What the map shows, as text. The map itself is drawn in the browser, so
 * without this the page a search engine receives has a title and nothing else.
 */
export function MapIndex({ articles, locale }: { articles: MapArticle[]; locale: Locale }) {
  const groups = new Map<string, { label: string; count: number; areas: Set<string> }>();

  for (const article of articles) {
    const path = `/${article.categoryKey}/${article.subcategorySlug}`;
    const group = groups.get(path) ?? {
      label: article.subcategoryLabel,
      count: 0,
      areas: new Set<string>(),
    };
    group.count += 1;
    if (article.mainArea) group.areas.add(article.mainArea);
    groups.set(path, group);
  }

  const collator = new Intl.Collator(locale === "en" ? "en" : "el");

  return (
    <div className="frame py-12">
      <div className="guide">
        {[...groups]
          .sort(([, a], [, b]) => b.count - a.count)
          .map(([path, group]) => (
            <section key={path}>
              <h2 className="article__h2">
                <Link href={path} className="guide__link">
                  {group.label}
                </Link>{" "}
                ({group.count})
              </h2>
              <p className="guide__p">{[...group.areas].sort(collator.compare).join(", ")}</p>
            </section>
          ))}
      </div>
    </div>
  );
}
