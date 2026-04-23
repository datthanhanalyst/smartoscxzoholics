import { getDictionary, type Locale } from '@/i18n/dictionaries';

export default function GalleryPage({ params }: { params: { locale: string } }) {
  const locale = params.locale as Locale;
  const t = getDictionary(locale);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <h1 className="text-4xl md:text-5xl font-bold">{t.pages.gallery.title}</h1>
      <p className="mt-5 text-lg text-slate-600">{t.pages.gallery.intro}</p>
      <div className="mt-10 grid gap-3 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="aspect-square bg-slate-100 rounded-lg flex items-center justify-center text-slate-400 text-xs"
          >
            Photo {i + 1}
          </div>
        ))}
      </div>
    </section>
  );
}
