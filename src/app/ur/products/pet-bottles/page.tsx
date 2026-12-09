import { pageMeta, renderPage } from '@/views/registry';

export const metadata = pageMeta('petBottles', 'ur');

export default function Page() {
  return renderPage('petBottles', 'ur');
}
