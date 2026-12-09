import { pageMeta, renderPage } from '@/views/registry';

export const metadata = pageMeta('financialReports', 'ur');

export default function Page() {
  return renderPage('financialReports', 'ur');
}
