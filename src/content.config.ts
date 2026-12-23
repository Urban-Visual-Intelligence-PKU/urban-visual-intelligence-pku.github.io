import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { positions, titles } from './lib/positions';

// Rule: a field whose values can be listed is a z.enum, with the wording of each value in src/i18n/index.ts.
// Free text is only for what a person writes themselves or what a published record states.
// Every free-text field is { en, zh }. `en` is required; `zh` falls back to `en` when missing.
const localized = z.object({
  en: z.string().min(1),
  zh: z.string().min(1).optional(),
});

// One line of a person's CV sections (education, experience, ...).
const cvEntry = z.object({
  // When, as free text: "2023 – 2026", "2025.03", "2024". Give { en, zh } when the two languages differ ("2026 – present" / "2026 – 至今").
  period: z.union([localized, z.coerce.string().min(1)]).optional(),
  // The school, employer, project or award.
  title: localized,
  // Degree, position or role, shown after the title.
  role: localized.optional(),
  // One or two sentences shown underneath. Plain text.
  detail: localized.optional(),
  url: z.url().optional(),
});

const themes = defineCollection({
  loader: file('src/content/themes.yaml'),
  schema: z.object({
    code: z.string(),
    name: localized,
    description: localized,
    order: z.number().int(),
  }),
});

const people = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/people' }),
  schema: ({ image }) =>
    z.object({
      name: localized,
      // Optional English name the person goes by (e.g. Riki Wang). Shown after the main name on both language pages; on English pages nothing is shown without it.
      nickname: z.string().min(1).optional(),
      // For past members: shown with the name, as 博士 / 教授 after it in Chinese and Dr. / Prof. before it in English.
      honorific: z.enum(['dr', 'prof']).optional(),
      role: z.enum(['pi', 'postdoc', 'phd', 'master', 'undergrad', 'assistant', 'alumni']),
      since: z.number().int().min(2000).max(2100).optional(),
      until: z.number().int().min(2000).max(2100).optional(),
      // A more specific title than the role; the wording comes from i18n.
      title: z.enum(titles).optional(),
      enrollmentYear: z.number().int().min(2000).max(2100).optional(),
      interests: localized.optional(),
      // Short introduction, written in Markdown (paragraphs, **bold**, links, - / 1. lists). Shown under the
      // interests on the person page, and on the home page for the PI. Raw HTML is shown as text.
      bio: localized.optional(),
      // Shorter introduction for phones, shown there instead of `bio`. Falls back to `bio` when missing.
      bioShort: localized.optional(),
      // For past members (role `alumni`): position (a fixed choice) and institution, shown in place of `title`.
      now: z.strictObject({ position: z.enum(positions), org: localized }).optional(),
      avatar: image().optional(),
      // Optional upright photo for the person page, shown as a 4:5 portrait in place of the round avatar. Cards keep `avatar`.
      portrait: image().optional(),
      // Optional one-line motto shown under the name on the person page. The two languages need not be translations of each other.
      motto: localized.optional(),
      // Optional CV sections on the person page, each a list of entries in the order to show them. With any of them
      // present the page gets a section bar under the profile.
      cv: z
        .object({
          education: z.array(cvEntry),
          experience: z.array(cvEntry),
          projects: z.array(cvEntry),
          awards: z.array(cvEntry),
          teaching: z.array(cvEntry),
          service: z.array(cvEntry),
        })
        .partial()
        .optional(),
      email: z.string().optional(),
      links: z
        .object({
          homepage: z.url(),
          profile: z.url(),
          github: z.url(),
          huggingface: z.url(),
          scholar: z.url(),
          orcid: z.url(),
        })
        .partial()
        .default({}),
      order: z.number().int().default(100),
      // Opt out of search engine indexing for this person's /team/<id>/ page (adds <meta name="robots" content="noindex"> and excludes it from the sitemap).
      noindex: z.boolean().optional(),
    }),
});

const projects = defineCollection({
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/projects',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: localized,
      // Short name for member-card chips, e.g. the method name "GeoPix". Falls back to the title.
      short: z.string().max(24).optional(),
      theme: reference('themes'),
      // Kind of contribution: model (new AI model/algorithm), method (reusable applied urban method or system),
      // empirical (urban-science findings or audits), dataset (data resource or benchmark), review (review, perspective, book).
      type: z.enum(['model', 'method', 'empirical', 'dataset', 'review']),
      year: z.number().int().min(2000).max(2100),
      // Publication date, used for sorting. YYYY, YYYY-MM or YYYY-MM-DD.
      date: z.coerce.date(),
      venue: z.string().optional(),
      // Full author list exactly as published, including people outside the lab.
      authors: z.string(),
      // Lab members who worked on it; ids must match files in src/content/people.
      members: z.array(reference('people')).min(1),
      summary: localized,
      cover: image().optional(),
      coverAlt: localized.optional(),
      links: z
        .object({
          paper: z.url(),
          arxiv: z.url(),
          code: z.url(),
          dataset: z.url(),
          model: z.url(),
          demo: z.url(),
          project: z.url(),
          video: z.url(),
        })
        .partial()
        .default({}),
    }),
});

const news = defineCollection({
  loader: file('src/content/news.yaml'),
  schema: z.object({
    date: z.coerce.date(),
    text: localized,
    link: z.string().optional(),
  }),
});

export const collections = { themes, people, projects, news };
