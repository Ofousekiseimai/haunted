import Link from "@/components/ui/locale-link";

type LinkedRecord = { id: string | number; slug: string };

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

/** Turns [text](#id) and [text](/path) into links. An unknown id stays text. */
export function GuideText({
  text,
  basePath = "",
  articles = [],
}: {
  text: string;
  basePath?: string;
  articles?: LinkedRecord[];
}) {
  const parts: React.ReactNode[] = [];
  let last = 0;

  for (const match of text.matchAll(LINK)) {
    const [whole, label, target] = match;
    parts.push(text.slice(last, match.index));
    last = match.index + whole.length;

    let href: string | null = target;
    if (target.startsWith("#")) {
      const article = articles.find((entry) => String(entry.id) === target.slice(1));
      href = article ? `${basePath}/${article.slug}` : null;
    }
    parts.push(
      href ? (
        <Link key={match.index} href={href} className="guide__link">
          {label}
        </Link>
      ) : (
        label
      ),
    );
  }
  parts.push(text.slice(last));

  return <>{parts}</>;
}

export function GuideLead(props: Parameters<typeof GuideText>[0]) {
  return (
    <p className="guide guide__lead">
      <GuideText {...props} />
    </p>
  );
}

export function GuideSections({
  sections,
  basePath,
  articles,
}: {
  sections: { heading: string; body: string[] }[];
  basePath?: string;
  articles?: LinkedRecord[];
}) {
  return (
    <div className="guide">
      {sections.map((section) => (
        <section key={section.heading}>
          <h2 className="article__h2">{section.heading}</h2>
          {section.body.map((paragraph) => (
            <p key={paragraph} className="guide__p">
              <GuideText text={paragraph} basePath={basePath} articles={articles} />
            </p>
          ))}
        </section>
      ))}
    </div>
  );
}
