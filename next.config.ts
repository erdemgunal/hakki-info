import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
        port: '',
        pathname: '/u/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.jsdelivr.net',
        port: '',
        // Limit to the public asset repo used for site images
        pathname: '/gh/erdemgunal/hakki-info-assets@latest/**',
      },
    ],
  },
};

export default nextConfig;