import type { Metadata } from 'next';
import { Icon } from '@/components/Icon';
import { ButtonLink } from '@/components/ui/Button';
import { ROUTES } from '@/content/routes';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Thank you',
  description: 'Your request has been sent to the EcoPack sales team.',
  path: ROUTES.thankYou,
  noindex: true,
});

export default function ThankYouPage() {
  return (
    <section aria-labelledby="page-title" className="section-y">
      <div className="container-page max-w-2xl text-center">
        <span className="mx-auto flex size-20 items-center justify-center rounded-full bg-brand-50 text-brand-600">
          <Icon name="check" className="size-10" strokeWidth={2.5} />
        </span>
        <h1 id="page-title" className="mt-8 text-4xl font-bold md:text-5xl">Thank you — we have your request</h1>
        <p className="mt-5 text-lg">
          Our sales team will review your requirements and contact you with a quotation or any questions. Please keep an eye on your email and phone.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href={ROUTES.products}>Browse products</ButtonLink>
          <ButtonLink href="/" variant="outline">Back to the homepage</ButtonLink>
        </div>
      </div>
    </section>
  );
}
