import { pageMeta, renderPage } from '@/views/registry';

export const metadata = pageMeta('memberships', 'en');

export default function Page() {
  return renderPage('memberships', 'en');
}
