import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
export const metadata: Metadata = {
  title: 'Mustafa Saied — Software Engineer',
  description:
    'Thoughtful software, clear experiences, and end-to-end ownership. Explore Mustafa’s work across enterprise ERP, real estate, and commerce.',
  icons: { icon: `${basePath}/assets/favicon.svg` },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href={`${basePath}/portfolio.css`} />
      </head>
      <body>{children}</body>
    </html>
  );
}
