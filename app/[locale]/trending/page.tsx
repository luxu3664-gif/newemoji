import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EmojiGrid } from "@/components/EmojiGrid";
import { trendingEmojis } from "@/lib/emoji-data";
import { isLocale, t, type Locale } from "@/lib/i18n";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const labels = t(locale);
  return {
    title: labels.trending,
    description: `${labels.popularNow}: ${labels.tagline}`
  };
}

export default async function TrendingPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const labels = t(locale as Locale);

  return (
    <main className="content-band">
      <div className="section-head">
        <h2>{labels.trending}</h2>
        <p>{labels.heroCopy}</p>
      </div>
      <EmojiGrid
        emojis={trendingEmojis}
        searchLabel={labels.search}
        copyLabel={labels.copyLabel}
        copiedLabel={labels.copied}
        emptyLabel={labels.empty}
      />
    </main>
  );
}
