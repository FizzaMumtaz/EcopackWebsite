import { pageMeta, renderPage } from '@/views/registry';

export const metadata = pageMeta('petBottles', 'en');

export default function Page() {
  return renderPage('petBottles', 'en');
}
