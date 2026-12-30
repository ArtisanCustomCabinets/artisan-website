import page from '../../content/gallery-page.json';

export interface GalleryPhoto {
  file: string;
  alt: string;
  /** Short caption under the photo on its gallery tab. */
  caption?: string;
  /** Slug of the project this photo belongs to: adds "From <project> →". */
  project?: string;
  /** Small copper tag after the caption, e.g. an award. */
  awardTag?: string;
  /** false = used only inside a project page, not shown on the tab. */
  inTab?: boolean;
}

export interface GalleryCategory {
  name: string;
  slug: string;
  tabId?: string;
  tabLabel?: string;
  order?: number;
  photos: GalleryPhoto[];
}

export interface ProjectRow {
  photos: string[]; // "<category>/<file>", one (full width) or two (side by side)
  caption?: string;
}

export interface Project {
  name: string;
  slug: string;
  order?: number;
  /** Leave "" to hide. When filled, the card and page show "Built by <builder>". */
  builder: string;
  tags: string[];
  badge?: string;
  description: string;
  award?: { text: string; url: string } | null;
  title: string;
  metaDescription: string;
  cover: string;
  rows: ProjectRow[];
}

const modules = import.meta.glob<{ default: GalleryCategory }>('/content/galleries/*.json', {
  eager: true,
});

export const categories: GalleryCategory[] = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

export function photoSrc(c: GalleryCategory, photo: GalleryPhoto): string {
  return `/gallery/${c.slug}/${photo.file}`;
}

/** Dedicated 4:3 crop used by gallery tiles, with the watermark inside the frame. */
export function tileSrc(c: GalleryCategory, photo: GalleryPhoto): string {
  return `/gallery/${c.slug}/${photo.file.replace(/\.jpe?g$/i, '.tile.jpg')}`;
}

/** Photos shown on a category's tab (and its /gallery/<slug>/ page), in order. */
export function tabPhotos(c: GalleryCategory): GalleryPhoto[] {
  return c.photos.filter((p) => p.inTab !== false);
}

/** Look up a photo by "<category>/<file>"; alt text lives once, in the category file. */
export function findPhoto(ref: string): { src: string; alt: string } {
  const [slug, file] = ref.split('/');
  const c = categories.find((x) => x.slug === slug);
  const photo = c?.photos.find((p) => p.file === file);
  if (!c || !photo) {
    throw new Error(`Project photo "${ref}" is not listed in content/galleries/${slug}.json`);
  }
  return { src: photoSrc(c, photo), alt: photo.alt };
}

const projectModules = import.meta.glob<{ default: Project }>('/content/projects/*.json', {
  eager: true,
});

export function projectPhotoCount(p: Project): number {
  return p.rows.reduce((n, r) => n + r.photos.length, 0);
}

/** Only projects with enough photos get a card and a page (content/gallery-page.json). */
export const projects: Project[] = Object.values(projectModules)
  .map((m) => m.default)
  .filter((p) => projectPhotoCount(p) >= page.minPhotosForProject)
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

export function projectHref(slug: string): string {
  return `/projects/${slug}/`;
}

export function findProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
