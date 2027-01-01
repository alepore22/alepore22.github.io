// The projects, in order, in the language asked for.
// English files hold only the words: cover, colours, date, tools and order come from the Italian file.
import { getCollection, getEntry } from 'astro:content';
import type { Lang } from './i18n';

export async function getWork(lang: Lang) {
  const work = (await getCollection('work')).sort((a, b) => a.data.order - b.data.order);
  const projects = await Promise.all(work.map(async (entry) => {
    const english = await getEntry('workEn', entry.id);
    const translated = Boolean(english);
    if (lang === 'it') return { id: entry.id, entry, data: entry.data, translated };
    // A project without a translation yet simply stays out of the English site.
    if (!english) return null;
    // The description falls back to the English summary, never to the Italian text.
    return { id: entry.id, entry: english, data: { ...entry.data, description: undefined, note: undefined, role: undefined, ...english.data }, translated };
  }));
  return projects.filter((p) => p !== null);
}
