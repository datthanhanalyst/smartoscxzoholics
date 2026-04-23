import { getDictionary, type Locale } from '@/i18n/dictionaries';
import GoogleFormEmbed from '@/components/GoogleFormEmbed';

export default function RegistrationPage({ params }: { params: { locale: string } }) {
  const locale = params.locale as Locale;
  const t = getDictionary(locale);

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <h1 className="text-4xl md:text-5xl font-bold">{t.pages.registration.title}</h1>
      <p className="mt-5 text-lg text-slate-600">{t.pages.registration.intro}</p>
      <div className="mt-10">
        <GoogleFormEmbed />
      </div>
    </section>
  );
}
