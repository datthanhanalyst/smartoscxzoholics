import Link from 'next/link';
import { getDictionary, type Locale } from '@/i18n/dictionaries';
import CountdownTimer from '@/components/CountdownTimer';

export default function HomePage({ params }: { params: { locale: string } }) {
  const locale = params.locale as Locale;
  const t = getDictionary(locale);

  return (
    <>
      <section className="bg-gradient-to-br from-zoho-red via-red-600 to-red-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-28">
          <p className="uppercase tracking-widest text-xs sm:text-sm opacity-90">
            {t.hero.eyebrow}
          </p>
          <h1 className="mt-3 text-4xl sm:text-6xl md:text-7xl font-bold leading-tight">
            {t.hero.title}
          </h1>
          <p className="mt-6 text-lg sm:text-xl font-medium">{t.hero.date}</p>
          <p className="text-base sm:text-lg opacity-90">{t.hero.venue}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/${locale}/registration`}
              className="inline-block bg-white text-zoho-red font-bold px-6 py-3 rounded-md hover:bg-slate-100 transition-colors"
            >
              {t.hero.cta}
            </Link>
            <Link
              href={`/${locale}/agenda`}
              className="inline-block border border-white/60 text-white font-semibold px-6 py-3 rounded-md hover:bg-white/10 transition-colors"
            >
              {t.hero.secondaryCta}
            </Link>
          </div>
          <div className="mt-12">
            <CountdownTimer locale={locale} />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-20">
        <h2 className="text-3xl md:text-4xl font-bold max-w-3xl">{t.pages.home.introTitle}</h2>
        <p className="mt-5 text-lg text-slate-600 max-w-3xl">{t.pages.home.intro}</p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {t.pages.home.highlights.map((h) => (
            <div
              key={h.title}
              className="p-6 border border-slate-200 rounded-lg hover:border-zoho-red hover:shadow-md transition-all"
            >
              <h3 className="font-bold text-lg text-slate-900">{h.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{h.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
