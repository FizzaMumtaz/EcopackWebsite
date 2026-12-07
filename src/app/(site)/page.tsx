import { JsonLd } from '@/components/seo/JsonLd';
import { ButtonLink } from '@/components/ui/Button';
import { SITE } from '@/content/site';
import { graph, organizationNode, websiteNode, webPageNode } from '@/lib/schema/shared';

// Setup placeholder. The real homepage replaces this once its content is provided.
export default function HomePage() {
  return (
    <>
      <JsonLd
        data={graph(
          organizationNode(),
          websiteNode(),
          webPageNode({
            path: '/',
            title: SITE.name,
            description: SITE.description,
            datePublished: '2026-12-07',
            dateModified: '2026-12-07',
          }),
        )}
      />
      <section className="section-y bg-surface">
        <div className="container-page max-w-3xl text-center">
          <p className="eyebrow">Setup complete</p>
          <h1 className="text-h1 mt-3">{SITE.name}</h1>
          <p className="mt-5 text-lg">
            The new Next.js site is set up. Pages will be added here as they are recreated.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <ButtonLink href="/">Home</ButtonLink>
            <ButtonLink href="/contact" variant="outline">
              Contact
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
