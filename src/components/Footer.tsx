import { getDictionary, type Locale } from '@/i18n/dictionaries';

export default function Footer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <footer className="bg-slate-900 text-slate-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid gap-8 md:grid-cols-3">
        <div>
          <div className="font-bold text-white text-lg">Zoholics Vietnam 2026</div>
          <p className="mt-2 text-sm">{t.footer.tagline}</p>
        </div>
        <div className="text-sm">
          <div className="font-semibold text-white">{t.hero.title}</div>
          <p className="mt-2">{t.hero.date}</p>
          <p>{t.hero.venue}</p>
        </div>
        <div className="text-sm">
          <div className="font-semibold text-white">{t.footer.hashtag}</div>
        </div>
      </div>
      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        {t.footer.rights}
      </div>
    </footer>
  );
}
