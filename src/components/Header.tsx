import Link from 'next/link';
import { getDictionary, type Locale } from '@/i18n/dictionaries';
import LanguageSwitcher from './LanguageSwitcher';

export default function Header({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const nav = [
    { href: `/${locale}`, label: t.nav.home },
    { href: `/${locale}/about`, label: t.nav.about },
    { href: `/${locale}/products`, label: t.nav.products },
    { href: `/${locale}/agenda`, label: t.nav.agenda },
    { href: `/${locale}/registration`, label: t.nav.registration },
    { href: `/${locale}/practical-info`, label: t.nav.practicalInfo },
    { href: `/${locale}/gallery`, label: t.nav.gallery },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <Link href={`/${locale}`} className="font-bold text-lg text-zoho-red whitespace-nowrap">
          Zoholics VN 2026
        </Link>
        <nav className="hidden lg:flex items-center gap-5 text-sm text-slate-700">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-zoho-red transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href={`/${locale}/registration`}
            className="hidden md:inline-flex bg-zoho-red text-white text-sm font-semibold px-4 py-2 rounded-md hover:bg-zoho-dark transition-colors"
          >
            {t.hero.cta}
          </Link>
          <LanguageSwitcher currentLocale={locale} />
        </div>
      </div>
    </header>
  );
}
