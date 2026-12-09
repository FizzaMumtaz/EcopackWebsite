import { pageMeta, renderPage } from '@/views/registry';

export const metadata = pageMeta('quality', 'en');

export default function Page() {
  return renderPage('quality', 'en');
}
