import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { isLocale, locales, t, type Locale } from "@/lib/i18n";

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

type LocaleParamsProps = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleParamsProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const labels = t(locale);

  return {
    title: {
      default: `${labels.siteName} - ${labels.tagline}`,
      template: `%s | ${labels.siteName}`
    },
    description: labels.heroCopy,
    alternates: {
      languages: Object.fromEntries(locales.map((item) => [item, `/${item}`]))
    }
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const currentLocale = locale as Locale;
  const labels = t(currentLocale);

  return (
    <div className="page-shell" lang={currentLocale} dir="ltr" data-locale={currentLocale}>
      <Header locale={currentLocale} labels={labels} />
      {children}
      <footer className="site-footer">{labels.footer}</footer>
    </div>
  );
}
