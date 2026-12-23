// Each page as Markdown, at its own URL plus ".md".
import type { APIRoute, InferGetStaticPropsType } from 'astro';
import { getCollection } from 'astro:content';
import { markdownPath, toMarkdown } from '../markdown';

export async function getStaticPaths() {
  const entries = await getCollection('docs');
  return entries.map((entry) => ({ params: { page: markdownPath(entry.id) }, props: { entry } }));
}

export const GET: APIRoute<InferGetStaticPropsType<typeof getStaticPaths>> = async ({ props }) =>
  new Response(await toMarkdown(props.entry), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
