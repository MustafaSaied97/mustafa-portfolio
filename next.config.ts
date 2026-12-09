import type { NextConfig } from 'next';
const config: NextConfig = {
  output: 'export',
  agentRules: false,
  experimental: { agentUpgrade: false },
  images: { unoptimized: true },
  poweredByHeader: false,
};
export default config;
