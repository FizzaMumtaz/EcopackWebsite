import { homeMeta, renderHome } from '@/views/registry';

export const metadata = homeMeta('ur');

export default function HomePage() {
  return renderHome('ur');
}
