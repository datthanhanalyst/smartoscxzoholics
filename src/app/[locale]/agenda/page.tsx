import { getDictionary, type Locale } from '@/i18n/dictionaries';

const schedule = [
  { time: '08:30 – 09:00', title: 'Check-in & Registration' },
  { time: '09:00 – 09:30', title: 'Opening Keynote' },
  { time: '09:30 – 10:30', title: 'Zoho Product Updates' },
  { time: '10:30 – 11:00', title: 'Coffee Break' },
  { time: '11:00 – 12:00', title: 'Track Sessions (Sales · Finance · HR)' },
  { time: '12:00 – 13:30', title: 'Lunch & Networking' },
  { time: '13:30 – 15:00', title: 'Workshops' },
  { time: '15:00 – 15:30', title: 'Coffee Break' },
  { time: '15:30 – 17:00', title: 'Customer Stories & Case Studies' },
  { time: '17:00 – 18:00', title: 'Closing & Happy Hour' },
];

export default function AgendaPage({ params }: { params: { locale: string } }) {
  const locale = params.locale as Locale;
  const t = getDictionary(locale);

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <h1 className="text-4xl md:text-5xl font-bold">{t.pages.agenda.title}</h1>
      <p className="mt-5 text-lg text-slate-600">{t.pages.agenda.intro}</p>
      <ol className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
        {schedule.map((s) => (
          <li key={s.time} className="py-4 flex items-baseline gap-6">
            <span className="font-mono text-sm text-zoho-red whitespace-nowrap w-32">{s.time}</span>
            <span className="text-slate-800">{s.title}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
