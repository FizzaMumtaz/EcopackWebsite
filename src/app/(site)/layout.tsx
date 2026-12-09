import { SiteChrome } from '@/components/layout/SiteChrome';

/** English site (paths without a language prefix). */
export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteChrome lang="en">{children}</SiteChrome>;
}
