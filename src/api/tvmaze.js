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
