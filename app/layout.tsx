import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'aMPV Vaccine Tracker',
  description: 'Search and compare public records for avian metapneumovirus vaccines and U.S. regulatory pathways.',
  icons: (process.env.NEXT_PUBLIC_BASE_PATH || '') + '/assets/favicon.svg',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
