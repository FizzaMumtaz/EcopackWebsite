import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/content/site';

/**
 * Crawling stays allowed on every host on purpose: non-production hosts are kept out of
 * search via the X-Robots-Tag noindex header, which a crawler only sees if it may fetch the page.
 *
 * AI crawlers are listed explicitly so the policy is a visible decision.
 * TODO (owner decision): allow or disallow AI *training* bots.
 */
const AI_SEARCH_BOTS = ['OAI-SearchBot', 'PerplexityBot', 'Claude-SearchBot', 'Claude-User'];
const AI_TRAINING_BOTS = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended'];
const DISALLOW = ['/api/', '/admin/'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: DISALLOW },
      { userAgent: AI_SEARCH_BOTS, allow: '/', disallow: DISALLOW },
      { userAgent: AI_TRAINING_BOTS, allow: '/', disallow: DISALLOW },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
