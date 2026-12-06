import type { APIRoute } from 'astro';
import { SITE } from '../site.config';
import {
  formatDateISO,
  getPublishedPosts,
  getSortedProjects,
} from '../lib/posts';

export const GET: APIRoute = async () => {
  const [posts, projects] = await Promise.all([
    getPublishedPosts(),
    getSortedProjects(),
  ]);

  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    `- Website: ${SITE.url}`,
    `- About: ${SITE.url}/about`,
    `- Projects: ${SITE.url}/projects`,
    `- RSS: ${SITE.url}/rss.xml`,
    '',
    '## Articles',
    '',
    ...posts.map(
      (post) =>
        `- [${post.data.title}](${SITE.url}/${post.data.slug}) ([Markdown](${SITE.url}/${post.data.slug}.md)) — ${formatDateISO(post.data.date)}: ${post.data.description}`,
    ),
    '',
    '## Projects',
    '',
    ...projects.map(
      (project) =>
        `- [${project.data.title}](${project.data.url}) — ${project.data.tagline}`,
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
