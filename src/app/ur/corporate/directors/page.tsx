import { pageMeta, renderPage } from '@/views/registry';

export const metadata = pageMeta('directors', 'ur');

export default function Page() {
  return renderPage('directors', 'ur');
}
