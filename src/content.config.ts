import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const portfolioCategories = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/portfolio-categories' }),
  schema: z.object({
    name: z.string(),
    slug: z.string(),
    order: z.number().optional(),
  }),
});

const pricingCategories = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/pricing-categories' }),
  schema: z.object({
    name: z.string(),
    slug: z.string(),
    order: z.number().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    mediaType: z.string().optional(),
    category: z.string(),
    aspectRatio: z.string().optional(),
    videoOrientation: z.string().optional(),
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
    mediaType: z.string().optional(),
    thumbnail: z.string().optional(),
    fullVideoUrl: z.string().optional(),
    videoOrientation: z.string().optional(),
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

const portfolioPages = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/portfolio-pages' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    eyebrow: z.string().optional(),
    subtitle: z.string().optional(),
    bannerImage: z.string().optional(),
    bannerTitle: z.string().optional(),
    bannerSubtitle: z.string().optional(),
    enabled: z.boolean().optional(),
    order: z.number().optional(),
  }),
});

const portfolioTabSchema = z.object({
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
});

const portfolioTabs = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/portfolio-tabs' }),
  schema: z.object({
    page: z.string(),
    name: z.string(),
    slug: z.string(),
    order: z.number().optional(),
    title: z.string().optional(),
    description: z.string().optional(),
    gallery: z
      .array(
        z.object({
          title: z.string(),
          mediaType: z.string().optional(),
          thumbnail: z.string().optional(),
          fullVideoUrl: z.string().optional(),
          aspectRatio: z.string().optional(),
          caption: z.string().optional(),
          order: z.number().optional(),
        })
      )
      .optional(),
    pricing: z.array(portfolioTabSchema).optional(),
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
    tab: z.string(),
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
  'portfolio-categories': portfolioCategories,
  'portfolio-pages': portfolioPages,
  'portfolio-tabs': portfolioTabs,
  'pricing-categories': pricingCategories,
  projects,
  'graduation-gallery': graduationGallery,
  'graduation-pricing': graduationPricing,
  'before-after': beforeAfter,
  pricing,
  testimonials,
  faq,
};
