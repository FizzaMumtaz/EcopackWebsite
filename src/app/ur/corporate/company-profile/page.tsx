import { pageMeta, renderPage } from '@/views/registry';

export const metadata = pageMeta('companyProfile', 'ur');

export default function Page() {
  return renderPage('companyProfile', 'ur');
}
