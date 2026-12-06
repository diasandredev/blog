import type { APIRoute } from 'astro';
import { formatDate, getPublishedPosts } from '../lib/posts';

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();

  const payload = posts.map((post) => ({
    title: post.data.title,
    description: post.data.description,
    slug: post.data.slug,
    topic: post.data.topic,
    tags: post.data.tags,
    date: formatDate(post.data.date),
  }));

  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
