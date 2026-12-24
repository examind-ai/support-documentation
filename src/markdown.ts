// The plain Markdown copy of each page, for AI tools and scripts.
import { getImage } from 'astro:assets';
import type { CollectionEntry } from 'astro:content';

const assets = import.meta.glob<{ default: ImageMetadata }>('./assets/*', { eager: true });

const absolute = (path: string) => new URL(path, import.meta.env.SITE).href;

/** A page's Markdown path, without the extension. The homepage keeps the name GitBook gave it. */
export const markdownPath = (id: string) => (id === 'index' || id === '' ? 'readme' : id);

export const markdownUrl = (id: string) => absolute(`/${markdownPath(id)}.md`);

/** Rewrites Starlight's components and asides as plain Markdown. Add a rule here when pages start using a new one. */
function plain(text: string) {
  return text
    .replace(/^import .+\n/gm, '')
    .replace(/^ *<(\/?(Steps|Tabs|CardGrid|figure)|\/TabItem)>$/gm, '')
    .replace(/<TabItem label="(.+?)">/g, '**$1**')
    .replace(/<\/?figcaption>/g, '')
    .replace(/^ *<(?:LinkCard|PictureCard)\s([^>]+)\/>/gm, (_, attributes) => {
      const { title, href, description } = readAttributes(attributes);
      return `- [${title}](${href}): ${description}`;
    })
    .replace(/<iframe\s([^>]+)><\/iframe>/g, (_, attributes) => {
      const { title, src } = readAttributes(attributes);
      return `[${title}](${src})`;
    })
    .replace(/^( *):::(\w+)\n([^]+?)\n\1:::$/gm, (_, indent, type, content) => {
      const lines = [`**${type[0].toUpperCase()}${type.slice(1)}**`, '', ...content.split('\n')];
      return lines.map((line) => `${indent}> ${line.replace(indent, '')}`.trimEnd()).join('\n');
    })
    .replace(/\]\((\/[^)#]*)/g, (_, path) => `](${markdownUrl(path.slice(1))}`);
}

function readAttributes(source: string): Record<string, string> {
  return Object.fromEntries([...source.matchAll(/(\w+)="([^"]*)"/g)].map(([, name, value]) => [name, value]));
}

async function linkImages(text: string) {
  const urls = new Map<string, string>();
  for (const [, file] of text.matchAll(/\]\(@assets\/([^)]+)\)/g)) {
    const image = assets[`./assets/${file}`]?.default;
    if (image) urls.set(file, absolute((await getImage({ src: image })).src));
  }
  return text.replace(/\]\(@assets\/([^)]+)\)/g, (link, file) => (urls.has(file) ? `](${urls.get(file)})` : link));
}

export async function toMarkdown({ id, body = '', data }: CollectionEntry<'docs'>) {
  // Odd parts are fenced code, which stays as written.
  const parts = body.split(/^( *```[^]*?^ *```)$/m);
  const content = await linkImages(parts.map((part, i) => (i % 2 ? part : plain(part))).join(''));

  const prose = content.replace(/^( *)```[^]*?^ *```$/gm, '').replace(/`[^`\n]+`/g, '');
  const leftover = prose.match(/<\/?[A-Za-z][^>]*>|:::.*|@assets.*/)?.[0];
  if (leftover) throw new Error(`${id}: src/markdown.ts has no plain Markdown for ${leftover}`);

  return [
    `> Every page is listed in [llms.txt](${absolute('/llms.txt')}).`,
    `# ${data.title}`,
    data.description,
    content.replace(/\n{3,}/g, '\n\n').trim(),
  ].join('\n\n') + '\n';
}
