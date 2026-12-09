import type { NextConfig } from 'next';
import { securityHeaders } from './src/lib/security/headers';

const nextConfig: NextConfig = {
  // Don't advertise the framework (X-Powered-By).
  poweredByHeader: false,
  reactStrictMode: true,

  images: {
    formats: ['image/avif', 'image/webp'],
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

  experimental: {
    serverActions: {
      // Quote form accepts a technical drawing up to 10 MB (UPLOAD.maxBytes) plus the text fields.
      bodySizeLimit: '11mb',
    },
  },

  // 301 map for old WordPress URLs. Fill in as pages are recreated.
  async redirects() {
    return [];
  },
};

export default nextConfig;
