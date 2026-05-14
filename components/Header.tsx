import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { localeNames, locales, type Locale } from "@/lib/i18n";
import { LogoMark } from "@/components/LogoMark";

type HeaderProps = {
  locale: Locale;
  labels: {
    siteName: string;
    categories: string;
    trending: string;
  };
};

export function Header({ locale, labels }: HeaderProps) {
  return (
    <header className="site-header">
      <Link className="brand" href={`/${locale}`}>
        <LogoMark />
        <span>{labels.siteName}</span>
      </Link>
      <div className="header-actions">
        <nav className="main-nav" aria-label="Primary navigation">
          <Link href={`/${locale}#categories`}>{labels.categories}</Link>
          <Link href={`/${locale}/trending`}>{labels.trending}</Link>
        </nav>
        <details className="locale-menu">
          <summary aria-label="Language selector">
            <span>{localeNames[locale]}</span>
            <ChevronDown aria-hidden="true" size={16} />
          </summary>
          <div className="locale-options">
            {locales.map((item) => (
              <Link className={item === locale ? "active" : ""} key={item} href={`/${item}`}>
                {localeNames[item]}
              </Link>
            ))}
          </div>
        </details>
      </div>
    </header>
  );
}
