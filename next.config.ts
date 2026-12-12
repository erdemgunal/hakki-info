import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: {
    // One root layout per language, so unmatched URLs need a global 404 page.
    globalNotFound: true,
  },
  // The site used to have separate pages; send old links to the matching part of the single page.
  async redirects() {
    return [
      { source: '/projects', destination: '/#projects', permanent: true },
      { source: '/projects/:slug', destination: '/#:slug', permanent: true },
      { source: '/contact', destination: '/#contact', permanent: true },
      { source: '/blog/:path*', destination: '/', permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
        port: '',
        pathname: '/u/**',
      },
    ],
  },
};

export default nextConfig;
