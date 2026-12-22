import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { sectionOf } from './navigation';

export const onRequest = defineRouteMiddleware(({ locals }) => {
  const { entry, pagination, sidebar, toc } = locals.starlightRoute;

  // Previous/next links to a section's "Overview" page name the section instead.
  for (const side of ['prev', 'next'] as const) {
    const link = pagination[side];
    const section = link?.label === 'Overview' && sectionOf(sidebar, link.href);
    if (link && section) pagination[side] = { ...link, label: section };
  }

  // The table of contents starts with the page's title. Starlight's "Overview" repeats a heading many pages have.
  if (toc?.items[0]) toc.items[0].text = entry.data.title;
});
