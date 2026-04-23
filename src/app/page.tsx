'use client';

import { useEffect } from 'react';

export default function RootRedirect() {
  useEffect(() => {
    window.location.replace('/vi/');
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center text-slate-500">
      <noscript>
        <a href="/vi/" className="underline">
          Go to Zoholics Vietnam 2026
        </a>
      </noscript>
    </div>
  );
}
