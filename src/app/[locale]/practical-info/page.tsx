import { getDictionary, type Locale } from '@/i18n/dictionaries';

export default function PracticalInfoPage({ params }: { params: { locale: string } }) {
  const locale = params.locale as Locale;
  const t = getDictionary(locale);

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
      <h1 className="text-4xl md:text-5xl font-bold">{t.pages.practicalInfo.title}</h1>
      <p className="mt-5 text-lg text-slate-600">{t.pages.practicalInfo.intro}</p>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="font-bold text-xl">Venue</h2>
          <p className="mt-2 text-slate-700">Pan Pacific Hanoi</p>
          <p className="text-slate-500 text-sm">1 Thanh Niên Road, Ba Đình, Hanoi, Vietnam</p>
          <div className="mt-4 aspect-video bg-slate-100 rounded-lg overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.567787861278!2d105.83961099999999!3d21.0499731!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135abea6bc08943%3A0x26fe222a6d057b05!2sPan%20Pacific%20Hanoi!5e0!3m2!1sen!2s!4v1776940862756!5m2!1sen!2s"
              title="Pan Pacific Hanoi — Google Maps"
              className="w-full h-full"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
        <div>
          <h2 className="font-bold text-xl">FAQ</h2>
          <ul className="mt-2 space-y-3 text-sm text-slate-700">
            <li>
              <span className="font-semibold">Dress code:</span> Business casual.
            </li>
            <li>
              <span className="font-semibold">Parking:</span> Available on-site at Pan Pacific
              Hanoi.
            </li>
            <li>
              <span className="font-semibold">Meals:</span> Lunch and refreshments are included.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
