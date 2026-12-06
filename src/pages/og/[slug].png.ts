import type { APIRoute, GetStaticPaths } from 'astro';
import { formatDate, getPublishedPosts, type BlogPost } from '../../lib/posts';
import { renderOgPng } from '../../lib/og';

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getPublishedPosts();
  return posts.map((post) => ({
    params: { slug: post.data.slug },
    props: { post },
  }));
};

export const GET: APIRoute = async ({ props }) => {
  const { post } = props as { post: BlogPost };

  const png = await renderOgPng({
    title: post.data.title,
    description: post.data.description,
    eyebrow: post.data.topic,
    meta: formatDate(post.data.date),
  });

  return new Response(Buffer.from(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
