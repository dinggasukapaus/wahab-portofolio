import siteData from '../content/site.json';
import landingData from '../content/landing.json';
import pricingExtrasData from '../content/pricing-extras.json';

export interface ProjectItem {
  title: string;
  category: 'video-editing' | 'color-grading' | 'photo-retouching';
  aspectRatio?: '16:9' | '9:16' | '4:5' | '1:1';
  client?: string;
  role?: string;
  durationOrCount?: string;
  tools?: string;
  thumbnail: string;
  previewLoop?: string;
  fullVideoUrl?: string;
  summary?: string;
  featured?: boolean;
  order?: number;
}

export interface BeforeAfterItem {
  title: string;
  mediaType: 'photo' | 'video-grade';
  beforeLabel?: string;
  afterLabel?: string;
  beforeImage: string;
  afterImage: string;
  notes?: string;
  order?: number;
}

export interface PricingItem {
  tab: 'video' | 'photo' | 'retainer';
  packageName: string;
  targetAudience?: string;
  priceLabel: string;
  pricePrefix?: string;
  unit?: string;
  highlighted?: boolean;
  badgeText?: string;
  turnaround?: string;
  revisions?: string;
  features?: string[];
  ctaLabel?: string;
  order?: number;
}

export interface TestimonialItem {
  clientName: string;
  clientRole?: string;
  quote: string;
  avatar?: string;
  order?: number;
}

export interface FaqItem {
  question: string;
  answer: string;
  order?: number;
}

function sortByOrder<T extends { order?: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
}

function unwrapGlob<T extends { order?: number }>(
  globResult: Record<string, unknown>
): T[] {
  const list = Object.values(globResult).map((mod) => {
    const wrapped = mod as { default?: T };
    return wrapped?.default ?? (mod as T);
  });
  return sortByOrder(list);
}

export const site = siteData;
export const landing = landingData;
export const pricingExtras = pricingExtrasData;

export function getProjects(): ProjectItem[] {
  const modules = import.meta.glob('../content/projects/*.json', { eager: true });
  return unwrapGlob<ProjectItem>(modules);
}

export function getBeforeAfterItems(): BeforeAfterItem[] {
  const modules = import.meta.glob('../content/before-after/*.json', { eager: true });
  return unwrapGlob<BeforeAfterItem>(modules);
}

export function getPricingItems(): PricingItem[] {
  const modules = import.meta.glob('../content/pricing/*.json', { eager: true });
  return unwrapGlob<PricingItem>(modules);
}

export function getTestimonials(): TestimonialItem[] {
  const modules = import.meta.glob('../content/testimonials/*.json', { eager: true });
  return unwrapGlob<TestimonialItem>(modules);
}

export function getFaqItems(): FaqItem[] {
  const modules = import.meta.glob('../content/faq/*.json', { eager: true });
  return unwrapGlob<FaqItem>(modules);
}

export function withBase(path?: string): string {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${normalizedBase}${normalizedPath}`;
}

export function buildWhatsAppUrl(phone?: string, message?: string): string {
  const digits = (phone || '').replace(/[^\d]/g, '');
  if (!digits) return '#footer-cta';
  const query = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${digits}${query}`;
}

export function getVideoEmbed(url?: string): { type: 'iframe' | 'video' | 'none'; src: string } {
  if (!url) return { type: 'none', src: '' };
  const trimmed = url.trim();

  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed)) {
    return { type: 'video', src: withBase(trimmed) };
  }

  const ytMatch = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  if (ytMatch?.[1]) {
    return {
      type: 'iframe',
      src: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?autoplay=1&rel=0`,
    };
  }

  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch?.[1]) {
    return {
      type: 'iframe',
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`,
    };
  }

  return { type: 'iframe', src: trimmed };
}
