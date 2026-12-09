import { pageMeta, renderPage } from '@/views/registry';

export const metadata = pageMeta('financialReports', 'en');

export default function Page() {
  return renderPage('financialReports', 'en');
}
