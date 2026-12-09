import type { Metadata } from 'next';
import { SiteChrome } from '@/components/layout/SiteChrome';
import { ButtonLink } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

/** 404 in both languages (the path is not known here, so English first with the Urdu line below). */
export default function NotFound() {
  return (
    <SiteChrome lang="en">
      <div className="section-y">
        <div className="container-page max-w-2xl text-center">
          <p className="eyebrow">Error 404</p>
          <h1 className="text-h1 mt-3">Page not found</h1>
          <p className="mt-5 text-lg">The page you are looking for has moved or no longer exists.</p>
          <p lang="ur" dir="rtl" className="font-urdu mt-3 text-lg">
            آپ جس صفحے کی تلاش میں ہیں وہ منتقل ہو چکا ہے یا موجود نہیں۔
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/">Back to the homepage</ButtonLink>
            <ButtonLink href="/ur" variant="outline">
              <span lang="ur" className="font-urdu">
                صفحہ اول
              </span>
            </ButtonLink>
          </div>
        </div>
      </div>
    </SiteChrome>
  );
}
