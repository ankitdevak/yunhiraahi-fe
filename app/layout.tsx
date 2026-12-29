import type { Metadata } from 'next';
import './globals.css';
import NavigationLoader from '@/components/NavigationLoader';

export const metadata: Metadata = {
  title: 'YunHiRaahi — Find your way, feel the journey',
  description: 'Small-group journeys into the heart of the Himalayas. Thoughtfully made trips, local stories, and people who feel like your kind of people.',
  openGraph: { title: 'YunHiRaahi — Find your way, feel the journey', description: 'Thoughtful journeys through the Himalayas.', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-theme="light" suppressHydrationWarning><body><NavigationLoader />{children}</body></html>;
}
