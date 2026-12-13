import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

export const GET: APIRoute = async () => {
  const posts = (await getCollection('posts'))
    .filter((p) => !p.data.draft)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  const lines = [
    `# ${SITE.title}`,
    `> ${SITE.description}`,
    '',
    `- Author: ${SITE.handle}`,
    `- PGP: ${SITE.pgp}`,
    `- RSS: ${SITE.url}/rss.xml`,
    '',
    '## Published Research & Writeups',
    ...posts.map(
      (p) =>
        `- [${p.data.code}: ${p.data.title}](${SITE.url}/posts/${p.id}/) — ${p.data.arch} | ${p.data.folder} | ${p.data.date.toISOString().slice(0, 10)}\n  ${p.data.description}`
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
