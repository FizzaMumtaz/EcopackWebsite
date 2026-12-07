import type { Metadata } from 'next';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { ButtonLink } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="section-y">
        <div className="container-page max-w-2xl text-center">
          <p className="eyebrow">Error 404</p>
          <h1 className="text-h1 mt-3">Page not found</h1>
          <p className="mt-5 text-lg">The page you are looking for has moved or no longer exists.</p>
          <div className="mt-8 flex justify-center">
            <ButtonLink href="/">Back to the homepage</ButtonLink>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
