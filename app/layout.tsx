import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
export const metadata: Metadata = {
  title: 'Mustafa Saied — The Creative Engineer',
  description:
    'Senior front-end engineer with an artist’s instinct. Thoughtful interfaces, scalable systems, and creative engineering.',
  icons: { icon: '/assets/favicon.svg' },
  openGraph: {
    title: 'Mustafa Saied — The Creative Engineer',
    description:
      'Engineering is the foundation. Imagination is the difference.',
  },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
