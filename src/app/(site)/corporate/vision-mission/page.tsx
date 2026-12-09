import { pageMeta, renderPage } from '@/views/registry';

export const metadata = pageMeta('visionMission', 'en');

export default function Page() {
  return renderPage('visionMission', 'en');
}
