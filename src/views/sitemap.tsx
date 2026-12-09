import corporateBanner from '@/assets/ecopack/banners/corporate.jpg';
import { Icon } from '@/components/Icon';
import { InnerPage } from '@/components/inner/InnerPage';
import { NavLink } from '@/components/ui/NavLink';
import { TEAM } from '@/content/ecopack';
import type { Lang } from '@/content/i18n';
import { META } from '@/content/pages';
import { ROUTES, teamPath } from '@/content/routes';
import { NAVIGATION, NAV_LABELS as N } from '@/content/site';

/** Human sitemap (original /urdu/site_map.html), built from the same menu data as the header. */
export function SitemapView({ lang }: { lang: Lang }) {
  const path = ROUTES.sitemapPage;
  const groups = NAVIGATION.map((g) =>
    g.label.en === 'Our Team' ? { ...g, children: [...(g.children ?? []), ...TEAM.map((m) => ({ label: m.name, href: teamPath(m.slug) }))] } : g,
  );
  return (
    <InnerPage
      lang={lang}
      path={path}
      title={META.sitemap.title}
      description={META.sitemap.description}
      banner={corporateBanner}
      trail={[{ name: N.home, path: ROUTES.home }, { name: META.sitemap.title, path }].slice(1)}
      sidebar="corporate"
    >
      <div className="reveal-stagger grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {groups.map((g, i) => (
          <section key={g.label.en} style={{ '--i': i } as React.CSSProperties} className="rounded-3xl border border-line bg-white p-6">
            <h2 className="text-lg font-bold uppercase">
              <NavLink href={g.href} lang={lang} className="hover:text-brand-700">
                {g.label[lang]}
              </NavLink>
            </h2>
            {g.children ? (
              <ul className="mt-4 space-y-2">
                {g.children.map((c) => (
                  <li key={c.label.en + c.href}>
                    <NavLink href={c.href} lang={lang} className="group inline-flex items-center gap-2 text-body hover:text-brand-700">
                      <Icon name="arrow-right" className="size-3.5 text-lime-500 transition group-hover:translate-x-0.5 rtl:rotate-180" />
                      {c.label[lang]}
                    </NavLink>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </div>
    </InnerPage>
  );
}
