const BASE_URL = 'https://api.tvmaze.com';
const SHOWS_LIMIT = 20;

export async function fetchShows() {
  const response = await fetch(`${BASE_URL}/shows?page=0`);

  if (!response.ok) {
    throw new Error(`TVmaze request failed with status ${response.status}`);
  }

  const shows = await response.json();
  return shows.slice(0, SHOWS_LIMIT);
}

// Searches the whole TVmaze database by show name (up to 10 results).
export async function searchShows(query, signal) {
  const response = await fetch(
    `${BASE_URL}/search/shows?q=${encodeURIComponent(query)}`,
    { signal },
  );

  if (!response.ok) {
    throw new Error(`TVmaze search failed with status ${response.status}`);
  }

  const results = await response.json();
  return results.map((item) => item.show);
}

export async function fetchShowById(id, signal) {
  const response = await fetch(`${BASE_URL}/shows/${id}`, { signal });

  if (!response.ok) {
    throw new Error(`TVmaze request failed with status ${response.status}`);
  }

  return response.json();
}
