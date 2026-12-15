import { securityHeaders } from './src/lib/security/headers.mjs';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Don't advertise the framework (X-Powered-By).
  poweredByHeader: false,
  reactStrictMode: true,

  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 85],
    // SVGs through next/image are sandboxed and downloaded, never executed.
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    contentDispositionType: 'attachment',
  },

  // Security headers are applied by the app so they work on any host
  // (Vercel, VPS behind nginx, etc.). nginx may add the same headers too.
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders() }];
  },

  // 301 map for the old WordPress / static URLs of ecopack.com.pk, so links and rankings carry over.
  async redirects() {
    /** @type {[string, string][]} */
    const map = [
      ['/about_us/company_profile', '/corporate/company-profile'],
      ['/about_us/vision-mission-statement', '/corporate/vision-mission'],
      ['/about_us/governence', '/corporate/governance'],
      ['/governance', '/corporate/governance'],
      ['/director-profile', '/corporate/directors'],
      ['/about_us/director-profiles', '/corporate/directors'],
      ['/about_us/investor-relations', '/investors'],
      ['/financial_reports', '/investors/financial-reports'],
      ['/products/pet_bottles', '/products/pet-bottles'],
      ['/products/preforms', '/products/pet-preforms'],
      ['/preforms/preforms', '/products/pet-preforms'],
      ['/urdu1/investor.html', '/investors'],
      ['/urdu1/credit-rating.html', '/investors/credit-rating'],
      ['/urdu1/memberships.html', '/corporate/memberships'],
      ['/urdu/site_map.html', '/site-map'],
      ['/urdu', '/ur'],
      ['/our_team/:slug', '/team/:slug'],
    ];
    // Old URLs were served with and without a trailing slash.
    return map.flatMap(([source, destination]) => [
      { source, destination, permanent: true },
      { source: `${source}/`, destination, permanent: true },
    ]);
  },
};

export default nextConfig;
