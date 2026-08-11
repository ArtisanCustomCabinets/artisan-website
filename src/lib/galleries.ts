export interface GalleryPhoto {
  file: string;
  alt: string;
}

export interface GalleryCategory {
  name: string;
  slug: string;
  order?: number;
  photos: GalleryPhoto[];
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
