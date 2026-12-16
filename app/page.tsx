import Script from 'next/script';
import { PortfolioContent } from '../components/portfolio/PortfolioContent';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export default function PortfolioPage() {
  return (
    <>
      <PortfolioContent />
      <Script src={`${basePath}/portfolio.js`} strategy="afterInteractive" />
      <Script
        src={`${basePath}/neural-brain.js`}
        type="module"
        strategy="afterInteractive"
      />
    </>
  );
}
