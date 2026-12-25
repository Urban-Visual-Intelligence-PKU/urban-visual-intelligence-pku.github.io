import { getCollection, type CollectionEntry } from 'astro:content';
import { pick, useT, type Lang } from '../i18n';

export type Project = CollectionEntry<'projects'>;
export type Person = CollectionEntry<'people'>;
export type Theme = CollectionEntry<'themes'>;

export const roleOrder = ['pi', 'postdoc', 'phd', 'master', 'undergrad', 'assistant', 'alumni'] as const;

const labLeads = new Set(['fan-zhang', 'lei-wang', 'yong-li']);

export function isLabProject(project: Project): boolean {
  return project.data.members.some(({ id }) => labLeads.has(id));
}

export async function getProjects(): Promise<Project[]> {
  return (await getAllProjects()).filter(isLabProject);
}

export async function getAllProjects(): Promise<Project[]> {
  const all = await getCollection('projects');
  // Astro only logs broken references inside arrays; fail the build instead so CI catches typos.
  const ids = new Set((await getCollection('people')).map((p) => p.id));
  for (const p of all) {
    const missing = p.data.members.filter((m) => !ids.has(m.id)).map((m) => m.id);
    if (missing.length) {
      throw new Error(
        `Project "${p.id}" lists members [${missing.join(', ')}], but there is no src/content/people/<id>.yaml for them. Check the spelling or add the person first.`,
      );
    }
  }
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getThemes(): Promise<Theme[]> {
  const all = await getCollection('themes');
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function getPeople(): Promise<Person[]> {
  const all = await getCollection('people');
  return all.sort(
    (a, b) =>
      roleOrder.indexOf(a.data.role) - roleOrder.indexOf(b.data.role) ||
      a.data.order - b.data.order ||
      (a.data.enrollmentYear ?? a.data.since ?? 0) - (b.data.enrollmentYear ?? b.data.since ?? 0) ||
      a.data.name.en.localeCompare(b.data.name.en),
  );
}

export function projectsOf(personId: string, projects: Project[]): Project[] {
  return projects.filter((p) => p.data.members.some((m) => m.id === personId));
}

export function membersOf(project: Project, people: Person[]): Person[] {
  return project.data.members
    .map((m) => people.find((p) => p.id === m.id))
    .filter((p): p is Person => Boolean(p));
}

// The smaller second name next to the main one.
// zh pages: the nickname, else the pinyin name. en pages: the nickname only.
export function altName(p: Person, lang: Lang): string {
  const { name, nickname } = p.data;
  if (lang === 'en') return nickname ?? '';
  return name.zh ? nickname ?? name.en : '';
}

// The line under the name: a past member's current position, else the title, else the role.
export function positionOf(p: Person, lang: Lang): string {
  const { role, now, title } = p.data;
  const t = useT(lang);
  if (role === 'alumni' && now) {
    const position = t(`position.${now.position}`);
    const org = pick(now.org, lang);
    return lang === 'zh' ? `${org}${position}` : `${position}, ${org}`;
  }
  return title ? t(`title.${title}`) : t(`member.${role}`);
}

export function years(p: Person, lang: Lang): string {
  const { role, enrollmentYear } = p.data;
  if (!enrollmentYear) return '';
  const label = role === 'postdoc' || role === 'assistant' ? 'people.employmentYear' : 'people.enrollmentYear';
  return `${useT(lang)(label)}: ${enrollmentYear}`;
}
