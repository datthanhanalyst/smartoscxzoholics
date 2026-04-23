import { getDictionary, type Locale } from '@/i18n/dictionaries';

export default function ProductsPage({ params }: { params: { locale: string } }) {
  const locale = params.locale as Locale;
  const t = getDictionary(locale);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <h1 className="text-4xl md:text-5xl font-bold">{t.pages.products.title}</h1>
      <p className="mt-5 text-lg text-slate-600 max-w-3xl">{t.pages.products.intro}</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {t.pages.products.categories.map((cat) => (
          <div
            key={cat}
            className="p-6 border border-slate-200 rounded-lg hover:border-zoho-red hover:shadow-md transition-all cursor-pointer"
          >
            <h3 className="font-semibold text-lg">{cat}</h3>
            <p className="mt-2 text-sm text-slate-500">Placeholder product list.</p>
          </div>
        ))}
      </div>
    </section>
  );
}
