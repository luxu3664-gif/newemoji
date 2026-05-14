import Link from "next/link";
import { EmojiGrid } from "@/components/EmojiGrid";
import { categories, emojis, getEmojisByCategory, trendingEmojis, type EmojiCategoryId } from "@/lib/emoji-data";
import { isLocale, t, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function LocaleHome({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const currentLocale = locale as Locale;
  const labels = t(currentLocale);
  const heroEmojis = ["✨", "😂", "❤️", "🔥", "🌍", "🎉", "🚀", "🥰", "👍", "🍕", "💡", "🇺🇳"];

  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{labels.tagline}</p>
          <h1>{labels.heroTitle}</h1>
          <p>{labels.heroCopy}</p>
        </div>
        <div className="hero-board" aria-hidden="true">
          {heroEmojis.map((emoji) => (
            <span className="hero-tile" key={emoji}>
              {emoji}
            </span>
          ))}
        </div>
      </section>

      <section className="content-band">
        <div className="section-head">
          <h2>{labels.popularNow}</h2>
          <p>{labels.tagline}</p>
        </div>
        <EmojiGrid
          emojis={trendingEmojis}
          searchLabel={labels.search}
          copyLabel={labels.copyLabel}
          copiedLabel={labels.copied}
          emptyLabel={labels.empty}
        />
      </section>

      <section className="content-band" id="categories">
        <div className="section-head">
          <h2>{labels.browseCategories}</h2>
          <p>{labels.allEmoji}: {emojis.length}</p>
        </div>
        <div className="category-grid">
          {categories.map((category) => {
            const preview = getEmojisByCategory(category.id as EmojiCategoryId)
              .slice(0, 9)
              .map((item) => item.emoji)
              .join(" ");

            return (
              <Link className="category-card" href={`/${currentLocale}/category/${category.id}`} key={category.id}>
                <strong>{category.name}</strong>
                <span>{category.description}</span>
                <div className="category-preview">{preview}</div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="content-band">
        <div className="section-head">
          <h2>{labels.allEmoji}</h2>
          <p>{labels.heroCopy}</p>
        </div>
        <EmojiGrid
          emojis={emojis}
          searchLabel={labels.search}
          copyLabel={labels.copyLabel}
          copiedLabel={labels.copied}
          emptyLabel={labels.empty}
          collapsedLimit={200}
          showMoreLabel={labels.showMore}
        />
      </section>
    </main>
  );
}
