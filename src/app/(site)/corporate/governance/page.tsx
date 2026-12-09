import { pageMeta, renderPage } from '@/views/registry';

export const metadata = pageMeta('governance', 'en');

export default function Page() {
  return renderPage('governance', 'en');
}
