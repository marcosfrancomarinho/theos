export type AstroImage = { src: string; alt: string; caption: string; source: string };
export type Discovery = { label: string; text: string };
export type PlanetCalculation = {
  title: string; description: string;
  galaxyOptions: { label: string; value: string }[];
  planetsPerGalaxy: string; planetsPerGalaxyLabel: string; note: string; conclusion?: string;
};
export type Chapter = { title: string; slug: string; body: string; image: AstroImage; discoveries?: Discovery[]; calculation?: PlanetCalculation | null };
export type Publication = {
  title: string;
  subtitle: string;
  author: string;
  slug: string;
  category: string;
  tags: string[];
  featured: boolean;
  status: string;
  cover: string;
  coverCaption: string;
  coverAlt?: string;
  chapterImages: AstroImage[];
  chapterCalculations?: (PlanetCalculation | null)[];
  chapterRedirects?: Record<string, string>;
  chapterDiscoveries?: Discovery[][];
  chapters: Chapter[];
  ending: string;
  introduction: string;
  minutes: number;
};
const files = import.meta.glob('./content/publications/*.md', { query: '?raw', import: 'default', eager: true });
export const slugify = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
export const readingMinutes = (text: string) =>
  Math.max(1, Math.ceil((text.match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu)?.length ?? 0) / 200));
export const publications: Publication[] = Object.values(files)
  .map((raw) => {
    const match = (raw as string).match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);
    if (!match) throw new Error('Publicação sem metadados');
    const metadata = JSON.parse(match[1]) as Publication;
    const [text, ending = ''] = match[2].split(/\n---\s*\n/);
    const headings = [...text.matchAll(/^## (?:Capítulo \d+ — |\d+\.\s+)(.+)\r?\n/gm)];
    const introduction = text.slice(0, headings[0]?.index ?? text.length).trim();
    const chapters = headings.map((heading, index) => ({
      title: heading[1],
      slug: slugify(heading[1]),
      body: text.slice(heading.index! + heading[0].length, headings[index + 1]?.index ?? text.length).trim(),
      image: metadata.chapterImages[index],
      calculation: metadata.chapterCalculations?.[index],
      discoveries: metadata.chapterDiscoveries?.[index],
    }));
    if (!chapters.length || chapters.some((c) => !c.image)) throw new Error('Capítulos ou imagens ausentes');
    return { ...metadata, chapters, ending, introduction, minutes: readingMinutes(`${text}\n${ending}`) };
  })
  .filter((p) => p.status === 'Publicado');
export const postPath = (post: Publication) => `/publicacoes/${post.slug}`;
export const chapterPath = (post: Publication, chapter: Chapter) => `${postPath(post)}/${chapter.slug}`;
