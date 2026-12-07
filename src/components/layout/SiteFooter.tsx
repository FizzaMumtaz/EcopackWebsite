import { SITE } from '@/content/site';

/** Placeholder footer. */
export function SiteFooter() {
  return (
    <footer className="bg-brand-900 text-brand-50">
      <div className="container-page py-10 text-sm">
        <p>
          © {new Date().getFullYear()} {SITE.legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
