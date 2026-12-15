import siteData from '../content/site.json';
import landingData from '../content/landing.json';
import pricingExtrasData from '../content/pricing-extras.json';

export interface CategoryItem {
  name: string;
  slug: string;
  order?: number;
}

export interface ProjectItem {
  title: string;
  mediaType?: string;
  category: string;
  aspectRatio?: string;
  videoOrientation?: string;
  client?: string;
  role?: string;
  durationOrCount?: string;
  tools?: string;
  thumbnail?: string;
  previewLoop?: string;
  fullVideoUrl?: string;
  summary?: string;
  featured?: boolean;
  order?: number;
}

export interface GraduationGalleryItem {
  title: string;
  mediaType?: string;
  thumbnail?: string;
  fullVideoUrl?: string;
  videoOrientation?: string;
  caption?: string;
  featured?: boolean;
  order?: number;
}

export interface GraduationPricingItem {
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
  tab: string;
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

export interface PortfolioPageItem {
  title: string;
  slug: string;
  eyebrow?: string;
  subtitle?: string;
  bannerImage?: string;
  bannerTitle?: string;
  bannerSubtitle?: string;
  enabled?: boolean;
  order?: number;
}

export interface PortfolioGalleryItem {
  title: string;
  mediaType?: string;
  thumbnail?: string;
  fullVideoUrl?: string;
  aspectRatio?: string;
  caption?: string;
  order?: number;
}

export interface PortfolioPackageItem {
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

export interface PortfolioTabItem {
  page: string;
  name: string;
  slug: string;
  order?: number;
  title?: string;
  description?: string;
  gallery?: PortfolioGalleryItem[];
  pricing?: PortfolioPackageItem[];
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

export function getPortfolioCategories(): CategoryItem[] {
  const modules = import.meta.glob('../content/portfolio-categories/*.json', { eager: true });
  return unwrapGlob<CategoryItem>(modules);
}

export function getPortfolioPages(): PortfolioPageItem[] {
  const modules = import.meta.glob('../content/portfolio-pages/*.json', { eager: true });
  return unwrapGlob<PortfolioPageItem>(modules);
}

export function getPortfolioPageBySlug(slug: string): PortfolioPageItem | undefined {
  return getPortfolioPages().find((page) => page.slug === slug);
}

export function getPortfolioTabs(pageSlug?: string): PortfolioTabItem[] {
  const modules = import.meta.glob('../content/portfolio-tabs/*.json', { eager: true });
  const tabs = unwrapGlob<PortfolioTabItem>(modules);
  const filtered = pageSlug ? tabs.filter((tab) => tab.page === pageSlug) : tabs;
  return filtered
    .map((tab) => ({
      ...tab,
      gallery: tab.gallery ? [...tab.gallery].sort((a, b) => (a.order ?? 999) - (b.order ?? 999)) : [],
      pricing: tab.pricing ? [...tab.pricing].sort((a, b) => (a.order ?? 999) - (b.order ?? 999)) : [],
    }))
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || a.name.localeCompare(b.name));
}

export function getPortfolioTabsByPage(): Map<string, PortfolioTabItem[]> {
  const map = new Map<string, PortfolioTabItem[]>();
  for (const tab of getPortfolioTabs()) {
    const list = map.get(tab.page) ?? [];
    list.push(tab);
    map.set(tab.page, list);
  }
  return map;
}

export function getPricingCategories(): CategoryItem[] {
  const modules = import.meta.glob('../content/pricing-categories/*.json', { eager: true });
  return unwrapGlob<CategoryItem>(modules);
}

export function resolveCategorySlug(
  rawValue: string | undefined,
  categories: CategoryItem[],
  legacyMap: Record<string, string> = {}
): string {
  if (!rawValue) return '';
  const trimmed = rawValue.trim();
  const lower = trimmed.toLowerCase();

  // Direct slug or name match
  const direct = categories.find(
    (c) => c.slug.toLowerCase() === lower || c.name.toLowerCase() === lower
  );
  if (direct) return direct.slug;

  // Handle Pages CMS file-path references (e.g. src/content/.../01-photography.json)
  const fileBase = lower.split('/').pop()?.replace(/\.json$/i, '') || '';
  const strippedBase = fileBase.replace(/^\d+-/, '');
  const byPath = categories.find(
    (c) => c.slug.toLowerCase() === fileBase || c.slug.toLowerCase() === strippedBase
  );
  if (byPath) return byPath.slug;

  // Legacy category mapping fallback
  if (legacyMap[lower]) return legacyMap[lower];

  return lower;
}

export function getProjects(): ProjectItem[] {
  const modules = import.meta.glob('../content/projects/*.json', { eager: true });
  return unwrapGlob<ProjectItem>(modules);
}

export function getGraduationGallery(): GraduationGalleryItem[] {
  const modules = import.meta.glob('../content/graduation-gallery/*.json', { eager: true });
  return unwrapGlob<GraduationGalleryItem>(modules);
}

export function getGraduationPricing(): GraduationPricingItem[] {
  const modules = import.meta.glob('../content/graduation-pricing/*.json', { eager: true });
  return unwrapGlob<GraduationPricingItem>(modules);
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
  if (!digits) return '#contact';
  const query = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${digits}${query}`;
}

export interface VideoEmbedResult {
  type: 'iframe' | 'video' | 'none';
  src: string;
  provider?: 'youtube' | 'gdrive' | 'vimeo' | 'direct';
  autoThumb?: string;
}

export function getVideoEmbed(url?: string): VideoEmbedResult {
  if (!url) return { type: 'none', src: '' };
  const trimmed = url.trim();

  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed)) {
    return { type: 'video', src: withBase(trimmed), provider: 'direct' };
  }

  const ytMatch = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  if (ytMatch?.[1]) {
    return {
      type: 'iframe',
      src: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?autoplay=1&rel=0`,
      provider: 'youtube',
      autoThumb: `https://img.youtube.com/vi/${ytMatch[1]}/hqdefault.jpg`,
    };
  }

  const gdriveMatch = trimmed.match(
    /drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=[^&]+&)?id=)([A-Za-z0-9_-]{10,})/
  );
  if (gdriveMatch?.[1]) {
    return {
      type: 'iframe',
      src: `https://drive.google.com/file/d/${gdriveMatch[1]}/preview`,
      provider: 'gdrive',
    };
  }

  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch?.[1]) {
    return {
      type: 'iframe',
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`,
      provider: 'vimeo',
    };
  }

  return { type: 'iframe', src: trimmed };
}
