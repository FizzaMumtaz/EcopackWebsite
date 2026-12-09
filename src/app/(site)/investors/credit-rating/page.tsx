import { pageMeta, renderPage } from '@/views/registry';

export const metadata = pageMeta('creditRating', 'en');

export default function Page() {
  return renderPage('creditRating', 'en');
}
