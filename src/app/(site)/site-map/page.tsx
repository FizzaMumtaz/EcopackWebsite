import { pageMeta, renderPage } from '@/views/registry';

export const metadata = pageMeta('sitemap', 'en');

export default function Page() {
  return renderPage('sitemap', 'en');
}
