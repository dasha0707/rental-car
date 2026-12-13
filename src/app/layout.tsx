import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import Header from '@/components/Header/Header';
import Providers from './providers';
import './globals.css';

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'RentalCar', template: '%s | RentalCar' },
  description: 'Find your perfect rental car. Reliable and budget-friendly rentals for any journey.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" translate="no" className={`${manrope.variable} notranslate`}>
      <body>
        <Providers>
          <Header />
          {children}
        </Providers>
      </body>
    </html>
  );
}
