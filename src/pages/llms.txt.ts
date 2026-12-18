// /llms.txt: a plain-text summary of the site for AI tools (llmstxt.org convention).
// Built from the same data as the pages, so it stays current. Facts and links only.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { email, profiles } from '../data/site';
import {
  headline,
  summary,
  experience,
  skillGroups,
  patents,
  education,
  pdfPath,
} from '../data/resume';
import { siteUrl, location } from '../data/structured-data';

export const GET: APIRoute = async () => {
  const projects = (await getCollection('projects', (p) => p.data.status === 'public')).sort(
    (a, b) => a.data.order - b.data.order,
  );

  const lines = [
    '# Mike DeMar',
    '',
    `> ${headline} at ${experience[0]!.company}, based in ${location}. ${summary}`,
    '',
    '## Case studies',
    '',
    ...projects.map(
      (p) =>
        `- [${p.data.title}](${siteUrl}/work/${p.id}/): ${p.data.summary} Role: ${p.data.role}. Years: ${p.data.years}.`,
    ),
    '',
    '## Experience',
    '',
    ...experience.map(
      (job) => `- ${job.company}: ${job.roles.map((r) => `${r.title} (${r.dates})`).join(', ')}`,
    ),
    `- Education: ${education.degree}, ${education.school} (${education.year})`,
    `- Design patents: ${patents.map((p) => `${p.name} (${p.id}, ${p.year})`).join('; ')}`,
    '',
    '## Skills',
    '',
    ...skillGroups.map((g) => `- ${g.label}: ${g.items.join(', ')}`),
    '',
    '## Links',
    '',
    `- [About](${siteUrl}/about/)`,
    `- [Resume (HTML)](${siteUrl}/resume/)`,
    `- [Resume (PDF)](${siteUrl}${pdfPath})`,
    `- [Contact](${siteUrl}/contact/): ${email}`,
    `- [LinkedIn](${profiles.linkedin})`,
    `- [Dribbble](${profiles.dribbble})`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
