import { ukrainianTitles } from '../data/ukrainianTitles.js';

// Returns ids of shows whose Ukrainian title contains `query` (case-insensitive).
export function findUkrainianMatchIds(query) {
  const normalizedQuery = query.toLocaleLowerCase('uk');

  return Object.entries(ukrainianTitles)
    .filter(([, title]) =>
      title.toLocaleLowerCase('uk').includes(normalizedQuery),
    )
    .map(([id]) => Number(id));
}

// Joins show lists in order; a show already seen (same id) is skipped.
export function mergeShowsById(...lists) {
  const showsById = new Map();

  for (const list of lists) {
    for (const show of list) {
      if (!showsById.has(show.id)) {
        showsById.set(show.id, show);
      }
    }
  }

  return [...showsById.values()];
}
