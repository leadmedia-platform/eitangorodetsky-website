import type { PictureName } from "./lights/scenes";

export interface EssaySource {
  name: string;
  url?: string;
  date?: string;
}

export interface Question {
  question: string;
  answer: string;
}

export interface EssayFrontmatter {
  title: string;
  dek: string;
  date: string;
  /** Separate last-modified date; falls back to `date` in structured data if omitted. */
  dateModified?: string;
  /** Left out of every list and the sitemap. The page still opens at its own address. */
  hidden?: boolean;
  readTime: string;
  /** The picture made of lights at the top of the essay. A book if left out. */
  picture?: PictureName;
  excerpt: string;
  author?: string;
  pillar?: string;
  framework?: string;
  /** Extra schema keywords beyond framework + pillar (e.g. primary target phrases). */
  keywords?: string[];
  /** Shown under the essay, and in the schema as Article.citation[]. */
  sources?: EssaySource[];
  /** Shown near the end of the essay, and in the schema as FAQPage. */
  faqs?: Question[];
  /** Slug list for related-reading cluster links (2–5 slugs, same topical cluster). */
  related?: string[];
}

export interface Essay {
  slug: string;
  frontmatter: EssayFrontmatter;
}

export interface EssayWithContent extends Essay {
  content: string;
}
