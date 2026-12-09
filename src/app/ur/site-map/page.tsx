import { pageMeta, renderPage } from '@/views/registry';

export const metadata = pageMeta('sitemap', 'ur');

export default function Page() {
  return renderPage('sitemap', 'ur');
}
