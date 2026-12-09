import { pageMeta, renderPage } from '@/views/registry';

export const metadata = pageMeta('investors', 'en');

export default function Page() {
  return renderPage('investors', 'en');
}
