import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EmojiGrid } from "@/components/EmojiGrid";
import { categories, getCategory, getEmojisByCategory, type EmojiCategoryId } from "@/lib/emoji-data";
import { isLocale, locales, t, type Locale } from "@/lib/i18n";

type PageProps = {
  params: Promise<{ locale: string; category: string }>;
};

export function generateStaticParams() {
  return locales.flatMap((locale) => categories.map((category) => ({ locale, category: category.id })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, category } = await params;
  if (!isLocale(locale)) return {};
  const currentCategory = getCategory(category);
  if (!currentCategory) return {};
  const labels = t(locale);

  return {
    title: `${currentCategory.name} ${labels.categoryTitle}`,
    description: currentCategory.description
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { locale, category } = await params;
  if (!isLocale(locale)) notFound();

  const currentCategory = getCategory(category);
  if (!currentCategory) notFound();

  const labels = t(locale as Locale);
  const categoryEmojis = getEmojisByCategory(currentCategory.id as EmojiCategoryId);

  return (
    <main className="content-band">
      <div className="section-head">
        <h2>{currentCategory.name}</h2>
        <p>{currentCategory.description}</p>
      </div>
      <EmojiGrid
        emojis={categoryEmojis}
        searchLabel={labels.search}
        copyLabel={labels.copyLabel}
        copiedLabel={labels.copied}
        emptyLabel={labels.empty}
      />
    </main>
  );
}
