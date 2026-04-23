import { getDictionary, type Locale } from '@/i18n/dictionaries';

export default function AboutPage({ params }: { params: { locale: string } }) {
  const locale = params.locale as Locale;
  const t = getDictionary(locale);

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
      <h1 className="text-4xl md:text-5xl font-bold">{t.pages.about.title}</h1>
      <p className="mt-5 text-lg text-slate-600 max-w-3xl">{t.pages.about.intro}</p>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {[
          { k: '15+', v: 'Years of expertise' },
          { k: '1000+', v: 'Projects delivered' },
          { k: '40+', v: 'Zoho apps supported' },
        ].map((item) => (
          <div key={item.v} className="p-6 bg-slate-50 rounded-lg">
            <div className="text-3xl font-bold text-zoho-red">{item.k}</div>
            <div className="mt-1 text-sm text-slate-600">{item.v}</div>
          </div>
        ))}
      </div>
      <p className="mt-10 text-slate-700">{t.pages.about.body}</p>
    </section>
  );
}
