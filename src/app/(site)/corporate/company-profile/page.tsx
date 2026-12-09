import { pageMeta, renderPage } from '@/views/registry';

export const metadata = pageMeta('companyProfile', 'en');

export default function Page() {
  return renderPage('companyProfile', 'en');
}
