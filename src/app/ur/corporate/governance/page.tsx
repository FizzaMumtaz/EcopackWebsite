import { pageMeta, renderPage } from '@/views/registry';

export const metadata = pageMeta('governance', 'ur');

export default function Page() {
  return renderPage('governance', 'ur');
}
