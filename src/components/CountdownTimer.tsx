'use client';

import { useEffect, useState } from 'react';
import { getDictionary, type Locale } from '@/i18n/dictionaries';

const TARGET = new Date('2026-04-24T09:00:00+07:00').getTime();

function calc() {
  const total = Math.max(0, TARGET - Date.now());
  return {
    days: Math.floor(total / 86_400_000),
    hours: Math.floor((total / 3_600_000) % 24),
    minutes: Math.floor((total / 60_000) % 60),
    seconds: Math.floor((total / 1_000) % 60),
  };
}

export default function CountdownTimer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const [time, setTime] = useState(() => ({ days: 0, hours: 0, minutes: 0, seconds: 0 }));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTime(calc());
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  }, []);

  const cells = [
    { value: time.days, label: t.countdown.days },
    { value: time.hours, label: t.countdown.hours },
    { value: time.minutes, label: t.countdown.minutes },
    { value: time.seconds, label: t.countdown.seconds },
  ];

  return (
    <div>
      <p className="text-xs uppercase tracking-widest opacity-80">{t.countdown.label}</p>
      <div className="mt-3 flex gap-2 sm:gap-3">
        {cells.map((c) => (
          <div
            key={c.label}
            className="bg-white/10 backdrop-blur-sm rounded-lg px-3 sm:px-4 py-3 min-w-[70px] text-center"
          >
            <div className="text-2xl sm:text-3xl font-bold tabular-nums">
              {mounted ? String(c.value).padStart(2, '0') : '--'}
            </div>
            <div className="text-[10px] sm:text-xs uppercase tracking-wide opacity-80">
              {c.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
