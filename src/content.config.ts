import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// Content model: docs/sitemap.md. A missing required field fails the build.
const projects = defineCollection({
  loader: glob({ pattern: '**/index.mdx', base: './src/content/projects' }),
  schema: ({ image }) => {
    // An image slot. `src` is optional while real assets are being gathered:
    // without it the site renders a labelled placeholder tile. `alt` is always required
    // ("" only for decorative images).
    const media = z.object({
      src: image().optional(),
      alt: z.string(),
      label: z.string().optional(),
    });

    return z
      .object({
        title: z.string(),
        subtitle: z.string(),
        // Optional link on part of the subtitle, case study page only. `text` must appear in
        // `subtitle`; `label` is extra screen-reader context, like the body's external links.
        subtitleLink: z
          .object({ text: z.string(), href: z.string().url(), label: z.string().optional() })
          .optional(),
        summary: z.string(),
        // Optional search and link-preview description (~155 characters or fewer), when the
        // summary is too long for search results. Falls back to the summary.
        description: z.string().max(160).optional(),
        // Optional case-study opening that replaces `summary` in the case study header, so a
        // reader arriving from the home spotlight doesn't read the same sentence twice.
        lede: z.string().optional(),
        // Extra overview paragraph(s) shown only in the case study header, after the summary
        intro: z.array(z.string()).optional(),
        // One outcome figure for the home and /work/ spotlight. Only numbers that are on the
        // case study page itself.
        highlight: z.object({ value: z.string(), label: z.string() }).optional(),
        client: z.string(),
        years: z.string(),
        role: z.string(),
        scope: z.array(z.string()).min(1),
        awards: z.string().optional(),
        team: z.string().optional(),
        impact: z
          .array(z.object({ value: z.string(), label: z.string() }))
          .max(4)
          .optional(),
        // Optional sentence above the impact stats, for impact a number can't show
        impactIntro: z.string().optional(),
        cover: media,
        hero: media,
        // Optional film shown first on the case study instead of the hero image. Never autoplays.
        video: z
          .object({
            src: z.string().startsWith('/media/'),
            poster: image(),
            title: z.string(),
            summary: z.string().optional(),
            description: z.string().optional(),
            captions: z.string().optional(),
            duration: z.string().optional(),
          })
          .optional(),
        // Home spotlight: one hero image on its own, or one wide image then two.
        spotlight: z.union([z.tuple([media]), z.tuple([media, media, media])]),
        // Case-study table of contents. Each id must match a <Section id> in the body.
        sections: z.array(z.object({ id: z.string(), label: z.string() })).min(1),
        accent: z
          .string()
          .regex(/^#[0-9a-f]{6}$/i)
          .optional(),
        featured: z.boolean().default(false),
        order: z.number().int(),
        status: z.enum(['public', 'archive']).default('public'),
      })
      .refine((d) => !d.subtitleLink || d.subtitle.includes(d.subtitleLink.text), {
        message: 'subtitleLink.text must appear in subtitle',
        path: ['subtitleLink'],
      });
  },
});

// Archive: earlier and fun projects, as light pages listed under the case studies on /work/ (docs/sitemap.md).
// No hero, stats or table of contents: a short story, the facts and a grid of images.
const archive = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/archive' }),
  schema: ({ image }) => {
    const media = z.object({
      src: image().optional(),
      alt: z.string(),
      label: z.string().optional(),
    });

    return z.object({
      title: z.string(),
      // One line on the card and as the page's opening
      summary: z.string(),
      company: z.string().optional(),
      years: z.string().optional(),
      role: z.string().optional(),
      focus: z.array(z.string()).min(1),
      cover: media,
      // `wide: true` spans the whole grid at the image's own shape
      images: z.array(media.extend({ wide: z.boolean().optional() })),
      // Shape of every tile in the image grid; the viewer shows each image whole
      ratio: z.string().default('3 / 2'),
      columns: z.union([z.literal(2), z.literal(3)]).default(2),
      order: z.number().int(),
      status: z.enum(['public', 'hidden']).default('public'),
    });
  },
});

export const collections = { projects, archive };
