/**
 * Every inner page once: its English path, metadata and view. The English (app/(site)) and Urdu (app/ur)
 * route files are thin wrappers around these, so both languages always have the same pages.
 */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TEAM } from '@/content/ecopack';
import type { Lang } from '@/content/i18n';
import { META, type PageMeta } from '@/content/pages';
import { ROUTES, teamPath } from '@/content/routes';
import { pageMetadata } from '@/lib/metadata';
import { MembershipsView, QualityView } from './awards';
import { CompanyProfileView, DirectorsView, GovernanceView, VisionMissionView } from './corporate';
import { HomeView } from './HomeView';
import { CreditRatingView, FinancialReportsView, InvestorView } from './investors';
import { PetBottlesView, PetPreformsView } from './products';
import { SitemapView } from './sitemap';
import { TeamMemberView, teamMeta } from './team';

type PageDef = { path: string; meta: PageMeta; View: (p: { lang: Lang }) => React.ReactNode };

export const PAGES = {
  visionMission: { path: ROUTES.visionMission, meta: META.visionMission, View: VisionMissionView },
  companyProfile: { path: ROUTES.companyProfile, meta: META.companyProfile, View: CompanyProfileView },
  governance: { path: ROUTES.governance, meta: META.governance, View: GovernanceView },
  directors: { path: ROUTES.directors, meta: META.directors, View: DirectorsView },
  investors: { path: ROUTES.investorRelations, meta: META.investors, View: InvestorView },
  financialReports: { path: ROUTES.financialReports, meta: META.financialReports, View: FinancialReportsView },
  creditRating: { path: ROUTES.creditRating, meta: META.credit, View: CreditRatingView },
  petBottles: { path: ROUTES.petBottles, meta: META.bottles, View: PetBottlesView },
  petPreforms: { path: ROUTES.petPreforms, meta: META.preforms, View: PetPreformsView },
  quality: { path: ROUTES.qualityAssurance, meta: META.quality, View: QualityView },
  memberships: { path: ROUTES.memberships, meta: META.memberships, View: MembershipsView },
  sitemap: { path: ROUTES.sitemapPage, meta: META.sitemap, View: SitemapView },
} satisfies Record<string, PageDef>;

export type PageKey = keyof typeof PAGES;

export function pageMeta(key: PageKey, lang: Lang): Metadata {
  const p = PAGES[key];
  return pageMetadata({ lang, title: p.meta.title, description: p.meta.description, path: p.path });
}

export function renderPage(key: PageKey, lang: Lang) {
  const { View } = PAGES[key];
  return <View lang={lang} />;
}

/* ---------- Homepage ---------- */

export function homeMeta(lang: Lang): Metadata {
  return pageMetadata({ lang, title: META.home.title, absoluteTitle: true, description: META.home.description, path: ROUTES.home });
}

export function renderHome(lang: Lang) {
  return <HomeView lang={lang} />;
}

/* ---------- Team member pages ---------- */

export const teamParams = () => TEAM.map((m) => ({ slug: m.slug }));

const findMember = (slug: string) => TEAM.find((m) => m.slug === slug);

export function teamPageMeta(slug: string, lang: Lang): Metadata {
  const m = findMember(slug);
  if (!m) return {};
  const meta = teamMeta(m);
  return pageMetadata({ lang, title: meta.title, description: meta.description, path: teamPath(m.slug), type: 'article' });
}

export function renderTeam(slug: string, lang: Lang) {
  const m = findMember(slug);
  if (!m) notFound();
  return <TeamMemberView lang={lang} member={m} />;
}
