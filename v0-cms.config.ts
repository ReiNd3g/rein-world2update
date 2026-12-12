import { z } from 'zod';
import { defaultSchema, defineCollection, defineConfig, fields } from 'v0-cms/config';

export default defineConfig({
  collections: {
    webProjects: defineCollection({
      label: 'World 02 — Web projects',
      sortBy: 'order',
      schema: defaultSchema.extend({
        status: z.enum(['draft', 'published']).default('published'),
        order: z.number().int().min(1),
        demo: z.enum(['fragments', 'code', 'store', 'cargo']),
        category: fields.text(),
        period: fields.text(),
        tools: z.array(z.string()).default([]),
      }),
    }),
    musicTracks: defineCollection({
      label: 'World 05 — AI Music Lab',
      sortBy: 'order',
      schema: defaultSchema.extend({
        status: z.enum(['draft', 'published']).default('draft'),
        order: z.number().int().min(1),
        audioPath: z.string().regex(/^\/audio\/music\/[a-z0-9][a-z0-9-]*\.mp3$/).optional(),
        credits: fields.text().optional(),
        coverImage: fields.url().optional(),
      }),
    }),
    visualAds: defineCollection({
      label: 'World 04 — Campaign concepts',
      sortBy: 'order',
      schema: defaultSchema.extend({
        status: z.enum(['draft', 'published']).default('draft'),
        order: z.number().int().min(1),
        projectType: z.enum(['reference', 'concept']),
        brand: fields.text(),
        category: fields.text(),
        format: fields.text(),
        creativeLine: fields.text(),
        mediaType: z.enum(['video', 'image']),
        mediaPath: z.string().regex(/^\/world-ads\/[a-z0-9][a-z0-9-]*\.(mp4|png|jpg)$/),
      }),
    }),
    videoProjects: defineCollection({
      label: 'World 06 — Video Lab',
      sortBy: 'order',
      schema: defaultSchema.extend({
        status: z.enum(['draft', 'published']).default('draft'),
        order: z.number().int().min(1),
        sourceType: z.enum(['youtube', 'mp4']).default('youtube'),
        youtubeId: z.string().regex(/^[A-Za-z0-9_-]{11}$/).optional(),
        videoUrl: z.string().url().refine((value) => {
          const url = new URL(value);
          return url.protocol === 'https:'
            && url.hostname.endsWith('.public.blob.vercel-storage.com')
            && url.pathname.toLowerCase().endsWith('.mp4');
        }, 'Use a public HTTPS MP4 URL from Vercel Blob.').optional(),
        category: z.enum(['Lyric MV', 'Anime subtitling', 'Opening / ending', 'AI-generated video', 'Video sample']),
        format: fields.text().optional(),
      }).refine((entry) => entry.sourceType === 'youtube' ? Boolean(entry.youtubeId) : Boolean(entry.videoUrl), {
        message: 'Add a YouTube ID or MP4 URL matching the selected source type.',
        path: ['sourceType'],
      }),
    }),
  },
});
