import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  experimental: {
    agentUpgrade: 'security',
  },
  async redirects() {
    return [{ source: '/journey', destination: '/updates', permanent: true }];
  },
};

export default nextConfig;
