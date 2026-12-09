import { pageMeta, renderPage } from '@/views/registry';

export const metadata = pageMeta('petPreforms', 'ur');

export default function Page() {
  return renderPage('petPreforms', 'ur');
}
