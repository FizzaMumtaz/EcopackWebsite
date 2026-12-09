import { pageMeta, renderPage } from '@/views/registry';

export const metadata = pageMeta('creditRating', 'ur');

export default function Page() {
  return renderPage('creditRating', 'ur');
}
