export interface ProjectPhoto {
  file: string;
  alt: string;
  caption?: string;
  layout?: 'full' | 'half';
}

export interface Project {
  name: string;
  slug: string;
  location: string;
  featured?: boolean;
  order?: number;
  description: string;
  specs: {
    species: string;
    doorStyle: string;
    finish: string;
    scope: string;
  };
  photos: ProjectPhoto[];
}

const modules = import.meta.glob<{ default: Project }>('/content/projects/*.json', {
  eager: true,
});

export const projects: Project[] = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

export const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

export function specLine(p: Project): string {
  return [p.specs.species, p.specs.doorStyle, p.specs.finish].join(' · ');
}

export function photoSrc(p: Project, photo: ProjectPhoto): string {
  return `/work/${p.slug}/${photo.file}`;
}
