import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Zoholics Vietnam 2026 | SmartOSC',
  description:
    'Zoholics Vietnam 2026 — the annual Zoho user conference, hosted by SmartOSC. April 24, 2026 at Pan Pacific Hanoi.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
