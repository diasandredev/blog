import type { APIRoute, GetStaticPaths } from 'astro';
import { SITE } from '../site.config';
import { formatDateISO, getPublishedPosts, type BlogPost } from '../lib/posts';

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getPublishedPosts();
  return posts.map((post) => ({
    params: { slug: post.data.slug },
    props: { post },
  }));
};

export const GET: APIRoute = async ({ props }) => {
  const { post } = props as { post: BlogPost };
  const canonical = `${SITE.url}/${post.data.slug}`;

  const header = [
    `# ${post.data.title}`,
    '',
    `> ${post.data.description}`,
    '',
    `Author: [${SITE.author.name}](${SITE.url}/about) | Published: ${formatDateISO(post.data.date)} | Topic: ${post.data.topic} | Tags: ${post.data.tags.join(', ')} | Canonical: ${canonical}`,
    '',
  ].join('\n');

  const markdown = `${header}\n${(post.body ?? '').trim()}\n`;

  return new Response(markdown, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
};
