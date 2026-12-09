import { pageMeta, renderPage } from '@/views/registry';

export const metadata = pageMeta('petPreforms', 'en');

export default function Page() {
  return renderPage('petPreforms', 'en');
}
