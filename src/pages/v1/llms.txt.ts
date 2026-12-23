// An index of the help center for AI tools, in the sidebar's order. See https://llmstxt.org.
import type { StarlightUserConfig } from '@astrojs/starlight/types';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { markdownUrl } from '../../markdown';
import { sidebar } from '../../sidebar';

type SidebarItems = NonNullable<StarlightUserConfig['sidebar']>;

export const GET: APIRoute = async () => {
  const unlisted = new Map((await getCollection('docs')).map((entry) => [entry.id, entry]));

  function line(id: string, depth: number) {
    const entry = unlisted.get(id);
    if (!entry) throw new Error(`llms.txt: "${id}" is not a page, or is in the sidebar twice`);
    unlisted.delete(id);
    return `${'  '.repeat(depth)}- [${entry.data.title}](${markdownUrl(id)}): ${entry.data.description}`;
  }

  function lines(items: SidebarItems, depth = 0): string[] {
    return items.flatMap((item) => {
      if (typeof item === 'string') return line(item, depth);
      if ('slug' in item) return line(item.slug, depth);
      if (!('items' in item)) throw new Error('llms.txt: the sidebar has an item that is not a page or a group');
      // A group starts with its landing page, which the rest go under.
      const [landing, ...rest] = item.items;
      return [...lines([landing], depth), ...lines(rest, depth + 1)];
    });
  }

  const home = lines(sidebar.filter((item) => typeof item === 'string'));
  const sections = sidebar.flatMap((item) =>
    typeof item === 'object' && 'items' in item ? ['', `## ${item.label}`, '', ...lines(item.items)] : [],
  );
  const optional = [...unlisted.keys()].map((id) => line(id, 0));

  const text = [
    '# EXAMIND Help Center',
    '',
    '> Guides for instructors and IT teams who use EXAMIND to build, deliver, and grade assessments.',
    '',
    'Each link opens a page as Markdown. The web page has the same URL without `.md`, except the homepage, which is `/v1`.',
    '',
    ...home,
    ...sections,
    ...(optional.length ? ['', '## Optional', '', ...optional] : []),
    '',
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
