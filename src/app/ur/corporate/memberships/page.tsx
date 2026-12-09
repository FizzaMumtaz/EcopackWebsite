import { pageMeta, renderPage } from '@/views/registry';

export const metadata = pageMeta('memberships', 'ur');

export default function Page() {
  return renderPage('memberships', 'ur');
}
