import { pageMeta, renderPage } from '@/views/registry';

export const metadata = pageMeta('directors', 'en');

export default function Page() {
  return renderPage('directors', 'en');
}
