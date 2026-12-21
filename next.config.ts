import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  redirects: () => [
    {
      source: '/:path*',
      has: [{ type: 'host', value: 'www.michaeljustice.dev' }],
      destination: 'https://michaeljustice.dev/:path*',
      permanent: true,
    },
  ],
};

export default nextConfig;
