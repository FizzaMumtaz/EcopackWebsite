import { SiteChrome } from '@/components/layout/SiteChrome';

/** Urdu site under /ur — right-to-left, Nastaliq type. */
export default function UrduLayout({ children }: { children: React.ReactNode }) {
  return <SiteChrome lang="ur">{children}</SiteChrome>;
}
