import Image from 'next/image';
import Link from 'next/link';
import corporateBanner from '@/assets/ecopack/banners/corporate.jpg';
import { Icon } from '@/components/Icon';
import { InnerPage } from '@/components/inner/InnerPage';
import { NavLink } from '@/components/ui/NavLink';
import type { TeamMember } from '@/content/ecopack';
import { TEAM } from '@/content/ecopack';
import { localize, UI, type Lang } from '@/content/i18n';
import { ROUTES, teamPath } from '@/content/routes';
import { NAV_LABELS as N } from '@/content/site';

export function teamMeta(m: TeamMember) {
  return {
    title: { en: `${m.name.en} — ${m.role.en}`, ur: `${m.name.ur} — ${m.role.ur}` },
    description: {
      en: `${m.name.en}, ${m.role.en} of EcoPack Limited, Pakistan’s PET bottle and preform manufacturer.`,
      ur: `${m.name.ur}، ${m.role.ur}، ایکوپیک لمیٹڈ۔`,
    },
  };
}

/** Management executive profile (original /our_team/<name> pages). */
export function TeamMemberView({ lang, member }: { lang: Lang; member: TeamMember }) {
  const path = teamPath(member.slug);
  const meta = teamMeta(member);
  const i = TEAM.findIndex((t) => t.slug === member.slug);
  const prev = TEAM[(i - 1 + TEAM.length) % TEAM.length];
  const next = TEAM[(i + 1) % TEAM.length];

  return (
    <InnerPage
      lang={lang}
      path={path}
      title={member.name}
      description={meta.description}
      banner={corporateBanner}
      trail={[
        { name: N.team, path: ROUTES.teamSection },
        { name: member.name, path },
      ]}
      sidebar="team"
      hideTeamCard
      schemaType="ProfilePage"
    >
      <article className="grid gap-10 md:grid-cols-[16rem_minmax(0,1fr)]">
        <div className="reveal-zoom">
          <div className="relative mx-auto w-56 md:w-full">
            <Image
              src={member.photo}
              alt={member.name[lang]}
              sizes="16rem"
              priority
              quality={85}
              className="team-portrait-bg relative aspect-square w-full rounded-[1.75rem] border border-line object-cover shadow-[0_30px_50px_-30px_rgb(10_28_20/0.45)]"
            />
            <span aria-hidden="true" className="absolute -bottom-2 start-6 end-6 h-1 rounded-full bg-gradient-to-r from-brand-500 to-lime-400" />
          </div>
        </div>
        <div className="reveal">
          <p className="eyebrow">{member.role[lang]}</p>
          <h2 className="mt-1 text-3xl font-bold">{member.name[lang]}</h2>
          <span aria-hidden="true" className="mt-4 block h-1 w-14 rounded-full bg-gradient-to-r from-brand-500 to-lime-400" />
          <div className="mt-6 space-y-4 text-[1.05rem] leading-relaxed">
            {member.bio.map((p, k) => (
              <p key={k}>{p[lang]}</p>
            ))}
          </div>
        </div>
      </article>

      <nav aria-label={N.management[lang]} className="mt-14 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
        {[prev, next].map((m, k) =>
          m ? (
            <Link
              key={m.slug + k}
              href={localize(teamPath(m.slug), lang)}
              className={`group flex items-center gap-4 rounded-2xl border border-line p-4 transition hover:border-brand-300 hover:bg-brand-50 ${k === 1 ? 'sm:flex-row-reverse sm:text-end' : ''}`}
            >
              <Icon name="arrow-right" className={`size-5 shrink-0 text-brand-600 transition ${k === 0 ? 'rotate-180 group-hover:-translate-x-1 rtl:rotate-0 rtl:group-hover:translate-x-1' : 'group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1'}`} />
              <Image src={m.photo} alt="" sizes="48px" className="team-portrait-bg size-12 shrink-0 rounded-full object-cover ring-1 ring-line" />
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-muted">{k === 0 ? UI.previous[lang] : UI.next[lang]}</span>
                <span className="block font-semibold text-ink">{m.name[lang]}</span>
              </span>
            </Link>
          ) : null,
        )}
      </nav>
      <p className="mt-6">
        <NavLink href={ROUTES.teamSection} lang={lang} className="inline-flex items-center gap-2 font-semibold text-brand-700 hover:text-brand-800">
          <Icon name="arrow-right" className="size-4 rotate-180 rtl:rotate-0" /> {UI.backToTeam[lang]}
        </NavLink>
      </p>
    </InnerPage>
  );
}
