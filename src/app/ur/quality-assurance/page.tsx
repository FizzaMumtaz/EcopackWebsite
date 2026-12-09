import { pageMeta, renderPage } from '@/views/registry';

export const metadata = pageMeta('quality', 'ur');

export default function Page() {
  return renderPage('quality', 'ur');
}
