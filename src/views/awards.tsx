import qualityBanner from '@/assets/ecopack/banners/quality.jpg';
import { Gallery } from '@/components/inner/Gallery';
import { InnerPage } from '@/components/inner/InnerPage';
import type { Lang } from '@/content/i18n';
import { MEMBERSHIPS, MEMBERSHIPS_TITLE, META, QUALITY_CERTIFICATES, QUALITY_INTRO } from '@/content/pages';
import { ROUTES } from '@/content/routes';
import { NAV_LABELS as N } from '@/content/site';

export function QualityView({ lang }: { lang: Lang }) {
  const path = ROUTES.qualityAssurance;
  return (
    <InnerPage
      lang={lang}
      path={path}
      title={META.quality.title}
      description={META.quality.description}
      banner={qualityBanner}
      trail={[
        { name: N.awards, path },
        { name: N.quality, path },
      ]}
      sidebar="awards"
    >
      <p className="reveal text-xl leading-relaxed text-ink">{QUALITY_INTRO[lang]}</p>
      <div className="mt-10">
        <Gallery lang={lang} items={QUALITY_CERTIFICATES.map((c) => ({ image: c.image, title: c.title[lang] }))} />
      </div>
    </InnerPage>
  );
}

export function MembershipsView({ lang }: { lang: Lang }) {
  const path = ROUTES.memberships;
  return (
    <InnerPage
      lang={lang}
      path={path}
      title={META.memberships.title}
      description={META.memberships.description}
      banner={qualityBanner}
      trail={[
        { name: N.awards, path: ROUTES.qualityAssurance },
        { name: N.memberships, path },
      ]}
      sidebar="awards"
    >
      <h2 className="reveal text-2xl font-bold">{MEMBERSHIPS_TITLE[lang]}</h2>
      <div className="mt-8">
        <Gallery lang={lang} items={MEMBERSHIPS.map((c) => ({ image: c.image, title: c.title[lang] }))} />
      </div>
    </InnerPage>
  );
}
