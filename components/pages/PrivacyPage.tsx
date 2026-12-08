import { CookieSettingsLink } from "@/components/CookieSettingsLink";
import { privacy as en } from "@/content/en/privacy";
import { type PrivacyBlock, privacy as sr } from "@/content/sr/privacy";
import { homeHref, type Lang, privacyHref, ui } from "@/lib/i18n";
import { breadcrumbJsonLd, JsonLdScript } from "@/lib/jsonld";

function Block({ block }: { block: PrivacyBlock }) {
  if (typeof block === "string") return <p className="mt-4 leading-relaxed text-ink-soft">{block}</p>;
  if ("list" in block)
    return (
      <ul className="mt-4 space-y-3 leading-relaxed text-ink-soft">
        {block.list.map((item) => (
          <li key={item.slice(0, 40)} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-gold">
            {item}
          </li>
        ))}
      </ul>
    );
  if ("table" in block)
    return (
      <div className="-mx-5 mt-6 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-stone">
              {block.table.head.map((h) => (
                <th key={h} scope="col" className="py-3 pr-4 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.table.rows.map((row) => (
              <tr key={row[0]} className="border-b border-stone/70 align-top">
                {row.map((cell, i) =>
                  i === 0 ? (
                    <th key={i} scope="row" className="py-3 pr-4 font-mono text-[0.8rem] font-medium text-pine-800">
                      {cell}
                    </th>
                  ) : (
                    <td key={i} className="py-3 pr-4 text-ink-soft">
                      {cell}
                    </td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  return (
    <div className="mt-6">
      <CookieSettingsLink label={block.cookieButton} variant="button" />
    </div>
  );
}

export function PrivacyPage({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const p = lang === "en" ? en : sr;
  return (
    <>
      <JsonLdScript
        data={breadcrumbJsonLd([
          { name: t.home, path: homeHref(lang) },
          { name: p.title, path: privacyHref(lang) },
        ])}
      />
      <section className="bg-pine-900 pb-14 pt-32 text-cream md:pb-20 md:pt-40">
        <div className="container-x">
          <p className="eyebrow text-gold-soft">{p.eyebrow}</p>
          <h1 className="h-display mt-4 max-w-3xl text-4xl md:text-6xl">{p.title}</h1>
          <p className="mt-5 text-sm text-cream/65">
            {p.updatedLabel}: {p.updated}
          </p>
        </div>
      </section>

      <div className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-12">
        <nav aria-label={p.contents} className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-28">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-ink-soft">{p.contents}</p>
            <ol className="mt-4 space-y-2.5 text-sm">
              {p.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-ink-soft hover:text-pine-800">
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <article className="min-w-0 max-w-3xl lg:col-span-9">
          <p className="text-lg leading-relaxed text-ink">{p.intro}</p>
          {p.sections.map((s, i) => (
            <section key={s.id} id={s.id} className="mt-12 scroll-mt-28 border-t border-stone pt-10">
              <h2 className="h-display text-3xl text-pine-800">
                <span className="mr-3 text-xl text-gold-ink">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              {s.blocks.map((b, j) => (
                <Block key={j} block={b} />
              ))}
            </section>
          ))}
        </article>
      </div>
    </>
  );
}
