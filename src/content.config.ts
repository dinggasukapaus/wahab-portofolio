import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    mediaType: z.enum(['photo', 'video']).optional(),
    category: z.enum([
      'photography',
      'videography',
      'video-editing',
      'color-grading',
      'photo-retouching',
    ]),
    aspectRatio: z.enum(['16:9', '9:16', '4:5', '1:1']).optional(),
    videoOrientation: z.enum(['landscape', 'portrait', 'square']).optional(),
    client: z.string().optional(),
    role: z.string().optional(),
    durationOrCount: z.string().optional(),
    tools: z.string().optional(),
    thumbnail: z.string().optional(),
    previewLoop: z.string().optional(),
    fullVideoUrl: z.string().optional(),
    summary: z.string().optional(),
    featured: z.boolean().optional(),
    order: z.number().optional(),
  }),
});

const graduationGallery = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/graduation-gallery' }),
  schema: z.object({
    title: z.string(),
    mediaType: z.enum(['photo', 'video']).optional(),
    thumbnail: z.string().optional(),
    fullVideoUrl: z.string().optional(),
    videoOrientation: z.enum(['landscape', 'portrait', 'square']).optional(),
    caption: z.string().optional(),
    featured: z.boolean().optional(),
    order: z.number().optional(),
  }),
});

const graduationPricing = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/graduation-pricing' }),
  schema: z.object({
    packageName: z.string(),
    targetAudience: z.string().optional(),
    priceLabel: z.string(),
    pricePrefix: z.string().optional(),
    unit: z.string().optional(),
    highlighted: z.boolean().optional(),
    badgeText: z.string().optional(),
    turnaround: z.string().optional(),
    revisions: z.string().optional(),
    features: z.array(z.string()).optional(),
    ctaLabel: z.string().optional(),
    order: z.number().optional(),
  }),
});

const beforeAfter = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/before-after' }),
  schema: z.object({
    title: z.string(),
    mediaType: z.enum(['photo', 'video-grade']),
    beforeLabel: z.string().optional(),
    afterLabel: z.string().optional(),
    beforeImage: z.string(),
    afterImage: z.string(),
    notes: z.string().optional(),
    order: z.number().optional(),
  }),
});

const pricing = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/pricing' }),
  schema: z.object({
    tab: z.enum(['video', 'photo', 'retainer']),
    packageName: z.string(),
    targetAudience: z.string().optional(),
    priceLabel: z.string(),
    pricePrefix: z.string().optional(),
    unit: z.string().optional(),
    highlighted: z.boolean().optional(),
    badgeText: z.string().optional(),
    turnaround: z.string().optional(),
    revisions: z.string().optional(),
    features: z.array(z.string()).optional(),
    ctaLabel: z.string().optional(),
    order: z.number().optional(),
  }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/testimonials' }),
  schema: z.object({
    clientName: z.string(),
    clientRole: z.string().optional(),
    quote: z.string(),
    avatar: z.string().optional(),
    order: z.number().optional(),
  }),
});

const faq = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/faq' }),
  schema: z.object({
    question: z.string(),
    answer: z.string(),
    order: z.number().optional(),
  }),
});

export const collections = {
  projects,
  'graduation-gallery': graduationGallery,
  'graduation-pricing': graduationPricing,
  'before-after': beforeAfter,
  pricing,
  testimonials,
  faq,
};
