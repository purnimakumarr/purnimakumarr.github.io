import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: '/journey', destination: '/updates', permanent: true }];
  },
};

export default nextConfig;
