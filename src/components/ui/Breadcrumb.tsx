import { Icon } from '@/components/Icon';
import { NavLink } from './NavLink';

export type Crumb = { name: string; path: string };

/** Visible breadcrumb. The same trail feeds breadcrumbNode() for BreadcrumbList JSON-LD. */
export function Breadcrumb({ trail }: { trail: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
        {trail.map((c, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={c.path} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className="font-medium text-ink">
                  {c.name}
                </span>
              ) : (
                <>
                  <NavLink href={c.path} className="hover:text-brand-700">
                    {c.name}
                  </NavLink>
                  <Icon name="chevron-down" className="size-3.5 -rotate-90" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
