/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Consolidate every legacy alias onto the canonical custom domain so
      // search engines index one site. Each only fires if that host is
      // configured as an alias of this same Vercel project.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'mwihoti-portfolio.vercel.app' }],
        destination: 'https://www.danielmwihoti.site/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'danieled-portfolio.vercel.app' }],
        destination: 'https://www.danielmwihoti.site/:path*',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
