import { homeMeta, renderHome } from '@/views/registry';

export const metadata = homeMeta('en');

export default function HomePage() {
  return renderHome('en');
}
