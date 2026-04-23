'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { locales, type Locale } from '@/i18n/dictionaries';

export default function LanguageSwitcher({ currentLocale }: { currentLocale: Locale }) {
  const pathname = usePathname() || '/';

  return (
    <div className="flex items-center text-sm">
      {locales.map((loc, idx) => {
        const nextPath = pathname.replace(/^\/(vi|en)/, `/${loc}`) || `/${loc}`;
        const isActive = loc === currentLocale;
        return (
          <span key={loc} className="flex items-center">
            {idx > 0 && <span className="text-slate-300 px-1.5">|</span>}
            <Link
              href={nextPath}
              className={
                isActive
                  ? 'font-bold text-zoho-red'
                  : 'text-slate-500 hover:text-zoho-red transition-colors'
              }
            >
              {loc.toUpperCase()}
            </Link>
          </span>
        );
      })}
    </div>
  );
}
