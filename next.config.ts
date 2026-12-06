import type { NextConfig } from 'next';

const config: NextConfig = {
  async rewrites() {
    return [{ source: '/', destination: '/en' }, { source: '/work/:slug', destination: '/en/work/:slug' }];
  },
  async redirects() {
    return [
      { source: '/resume', destination: '/cv/eren-karakaya-en.pdf', permanent: true },
      { source: '/project', destination: '/#work', permanent: true },
      { source: '/about', destination: '/#experience', permanent: true },
    ];
  },
};
export default config;
