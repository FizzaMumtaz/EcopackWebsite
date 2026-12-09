import { pageMeta, renderPage } from '@/views/registry';

export const metadata = pageMeta('investors', 'ur');

export default function Page() {
  return renderPage('investors', 'ur');
}
