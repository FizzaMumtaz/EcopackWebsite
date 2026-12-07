import type { MetadataRoute } from 'next';
import { publicSitemap } from '@/lib/discovery/routes';

export default function sitemap(): MetadataRoute.Sitemap {
  return publicSitemap();
}
