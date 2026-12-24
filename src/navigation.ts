import type { StarlightRouteData } from '@astrojs/starlight/route-data';

type SidebarEntry = StarlightRouteData['sidebar'][number];
type SidebarLink = Extract<SidebarEntry, { type: 'link' }>;
type SidebarGroup = Extract<SidebarEntry, { type: 'group' }>;

/** The sidebar groups that hold a link, outermost first. */
function groupsAround(entries: SidebarEntry[], isMatch: (link: SidebarLink) => boolean): SidebarGroup[] | undefined {
  for (const entry of entries) {
    if (entry.type === 'link') {
      if (isMatch(entry)) return [];
    } else {
      const inner = groupsAround(entry.entries, isMatch);
      if (inner) return [entry, ...inner];
    }
  }
}

/** The name of the section that holds a page. */
export function sectionOf(sidebar: SidebarEntry[], href: string) {
  return groupsAround(sidebar, (link) => link.href === href)?.at(-1)?.label;
}

/** The sections above the current page, each linked to its landing page if it has one. */
export function breadcrumbs(sidebar: SidebarEntry[]) {
  return (groupsAround(sidebar, (link) => link.isCurrent) ?? [])
    .map(({ label, entries: [first] }) => ({ label, landing: first?.type === 'link' ? first : undefined }))
    .filter(({ landing }) => !landing?.isCurrent)
    .map(({ label, landing }) => ({ label, href: landing?.href }));
}
