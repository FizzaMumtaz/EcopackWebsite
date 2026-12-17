import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumb, type Crumb } from '@/components/ui/Breadcrumb';
import { NavLink } from '@/components/ui/NavLink';
import { CONTENT_DATES, TEAM } from '@/content/ecopack';
import { localize, UI, type L, type Lang } from '@/content/i18n';
import { DOCS, ROUTES, teamPath } from '@/content/routes';
import { NAV_LABELS as N } from '@/content/site';
import { breadcrumbNode, graph, webPageNode } from '@/lib/schema/shared';

export type SidebarGroup = 'corporate' | 'products' | 'financial' | 'awards' | 'team';

/** Sidebar menus, as on the original inner pages. */
const GROUPS: Record<SidebarGroup, { title: L; links: { label: L; href: string }[] }> = {
  corporate: {
    title: N.corporate,
    links: [
      { label: N.companyProfile, href: ROUTES.companyProfile },
      { label: N.governance, href: ROUTES.governance },
      { label: N.directors, href: ROUTES.directors },
      { label: N.visionMission, href: ROUTES.visionMission },
      { label: N.investors, href: ROUTES.investorRelations },
    ],
  },
  products: {
    title: N.products,
    links: [
      { label: N.bottles, href: ROUTES.petBottles },
      { label: N.preforms, href: ROUTES.petPreforms },
    ],
  },
  financial: {
    title: N.financials,
    links: [
      { label: N.reports, href: ROUTES.financialReports },
      { label: N.glance, href: DOCS.sixYearGlance },
      { label: N.investors, href: ROUTES.investorRelations },
    ],
  },
  awards: {
    title: N.awards,
    links: [
      { label: N.quality, href: ROUTES.qualityAssurance },
      { label: N.credit, href: ROUTES.creditRating },
      { label: N.memberships, href: ROUTES.memberships },
    ],
  },
  team: {
    title: N.management,
    links: TEAM.map((m) => ({ label: m.name, href: teamPath(m.slug) })),
  },
};

type InnerPageProps = {
  lang: Lang;
  /** English path of this page. */
  path: string;
  title: L;
  description: L;
  /** One banner image, or several for a slow crossfade (product pages). */
  banner: StaticImageData | StaticImageData[];
  trail: Crumb[];
  sidebar: SidebarGroup;
  /** Hide the "Team at EcoPack" card (e.g. on team pages, which list the team in the menu). */
  hideTeamCard?: boolean;
  schemaType?: 'WebPage' | 'AboutPage' | 'CollectionPage' | 'ProfilePage';
  children: React.ReactNode;
};

/**
 * Inner-page template from the original site, refined: banner image with the page title and breadcrumb,
 * a sidebar (section menu + "Team at EcoPack"), and the content column.
 */
export function InnerPage({ lang, path, title, description, banner, trail, sidebar, hideTeamCard, schemaType, children }: InnerPageProps) {
  const images = Array.isArray(banner) ? banner : [banner];
  const group = GROUPS[sidebar];
  const crumbs: Crumb[] = [{ name: UI.home, path: ROUTES.home }, ...trail];
  const here = path.split('#')[0];

  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({
            path: localize(path, lang),
            title: title[lang],
            description: description[lang],
            datePublished: CONTENT_DATES.published,
            dateModified: CONTENT_DATES.modified,
            lang,
            type: schemaType,
          }),
          breadcrumbNode(
            localize(path, lang),
            // Category labels without a page of their own are not schema list items (each item needs a URL).
            crumbs.flatMap((c) => (c.path ? [{ name: c.name[lang], path: localize(c.path, lang) }] : [])),
          ),
        )}
      />

      {/* Banner */}
      <section aria-labelledby="page-title" className="relative isolate overflow-hidden bg-navy-900">
        <div className={`absolute inset-0 -z-10 ${images.length > 1 ? 'banner-fade' : ''}`} aria-hidden="true">
          {images.map((img, i) => (
            <div key={i} className="absolute inset-0">
              <Image src={img} alt="" fill priority={i === 0} sizes="100vw" className="parallax-bg object-cover" />
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-900/90 via-navy-900/65 to-navy-900/20 rtl:bg-gradient-to-l" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1 bg-gradient-to-r from-brand-500 via-lime-400 to-brand-500" />
        <div className="container-page flex min-h-56 flex-col justify-end gap-4 py-10 md:min-h-72 md:py-14">
          <Breadcrumb trail={crumbs} lang={lang} tone="dark" />
          <h1 id="page-title" className="max-w-4xl text-3xl font-bold leading-tight text-white motion-safe:animate-[reveal-up_.8s_var(--ease-emphasized)_both] md:text-5xl">
            {title[lang]}
          </h1>
        </div>
      </section>

      <div className="container-page grid gap-10 py-12 md:py-16 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-14">
        {/* Content first in the DOM for screen readers and mobile; the sidebar sits beside it on large screens. */}
        <div className="min-w-0 lg:col-start-2 lg:row-start-1">{children}</div>

        <aside className="space-y-6 lg:col-start-1 lg:row-start-1 lg:sticky lg:top-32 lg:self-start">
          <nav aria-label={group.title[lang]} className="overflow-hidden rounded-3xl border border-line bg-white">
            <h2 className="bg-navy-900 px-5 py-3.5 text-base font-semibold text-white">{group.title[lang]}</h2>
            <ul className="p-2">
              {group.links.map((l) => {
                const active = l.href === here;
                return (
                  <li key={l.href}>
                    <NavLink
                      href={l.href}
                      lang={lang}
                      aria-current={active ? 'page' : undefined}
                      className="group flex items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-[0.95rem] text-body transition hover:bg-brand-50 hover:text-brand-800 aria-[current=page]:bg-brand-500 aria-[current=page]:font-semibold aria-[current=page]:text-white"
                    >
                      {l.label[lang]}
                      <Icon name="arrow-right" className="size-4 shrink-0 opacity-40 transition group-hover:translate-x-0.5 group-hover:opacity-100 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          {hideTeamCard ? null : (
            <section aria-labelledby="team-card-title" className="hidden rounded-3xl border border-line bg-surface p-5 lg:block">
              <h2 id="team-card-title" className="text-base font-semibold">
                {UI.teamAtEcopack[lang]}
              </h2>
              <ul className="mt-4 space-y-4">
                {TEAM.slice(0, 2).map((m) => (
                  <li key={m.slug}>
                    <Link href={localize(teamPath(m.slug), lang)} className="group flex gap-3">
                      <span className="team-portrait-bg relative size-14 shrink-0 overflow-hidden rounded-full ring-1 ring-line ring-offset-2 ring-offset-surface transition group-hover:ring-brand-400">
                        <Image src={m.photo} alt="" sizes="56px" className="size-full object-cover transition duration-500 group-hover:scale-105" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-semibold text-ink group-hover:text-brand-700">{m.name[lang]}</span>
                        <span className="block text-xs font-semibold text-brand-600">{m.role[lang]}</span>
                        <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-muted">{m.excerpt[lang]}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <NavLink
                href={ROUTES.teamSection}
                lang={lang}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide text-brand-700 hover:text-brand-800"
              >
                {UI.readMoreTeam[lang]}
                <Icon name="arrow-right" className="size-4 rtl:rotate-180" />
              </NavLink>
            </section>
          )}
        </aside>
      </div>
    </>
  );
}
