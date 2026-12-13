import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  const posts = (await getCollection('posts'))
    .filter((p) => !p.data.draft)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  const index = posts.map((p) => ({
    id: p.id,
    title: p.data.title,
    description: p.data.description,
    code: p.data.code,
    arch: p.data.arch,
    folder: p.data.folder,
    tags: p.data.tags,
    url: `/posts/${p.id}/`,
  }));

  return new Response(JSON.stringify(index, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
