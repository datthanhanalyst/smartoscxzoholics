const GOOGLE_FORM_SRC =
  'https://docs.google.com/forms/d/e/1FAIpQLSeGPxvn7z9QDb0Kt6Ufa5OZeh0nO0HB1bERCZGvXNOOx9Fzrg/viewform?embedded=true';

export default function GoogleFormEmbed({
  title = 'Zoholics Vietnam 2026 Registration',
  height = 1100,
}: {
  title?: string;
  height?: number;
}) {
  const isPlaceholder = GOOGLE_FORM_SRC.includes('REPLACE_WITH_FORM_ID');

  return (
    <div className="w-full border border-slate-200 rounded-lg overflow-hidden bg-white shadow-sm">
      {isPlaceholder ? (
        <div
          className="flex items-center justify-center text-center p-10 bg-slate-50"
          style={{ minHeight: height / 3 }}
        >
          <div>
            <p className="text-slate-700 font-semibold">Google Form placeholder</p>
            <p className="mt-2 text-sm text-slate-500 max-w-md mx-auto">
              Replace{' '}
              <code className="bg-slate-200 px-1.5 py-0.5 rounded">REPLACE_WITH_FORM_ID</code> in{' '}
              <code className="bg-slate-200 px-1.5 py-0.5 rounded">
                src/components/GoogleFormEmbed.tsx
              </code>{' '}
              with the actual Google Form ID (e.g.{' '}
              <code className="bg-slate-200 px-1.5 py-0.5 rounded">1FAIpQLSd...</code>) to embed the
              live registration form.
            </p>
          </div>
        </div>
      ) : (
        <iframe
          src={GOOGLE_FORM_SRC}
          width="100%"
          height={height}
          title={title}
          className="block"
        >
          Loading…
        </iframe>
      )}
    </div>
  );
}
