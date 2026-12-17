import { useEffect, useState } from 'react';
import { fetchShowById, fetchShows, searchShows } from './api/tvmaze.js';
import { useDebounce } from './hooks/useDebounce.js';
import { useTheme } from './hooks/useTheme.js';
import { findUkrainianMatchIds, mergeShowsById } from './utils/search.js';
import Loader from './components/Loader.jsx';
import ErrorMessage from './components/ErrorMessage.jsx';
import SearchBar from './components/SearchBar.jsx';
import ShowList from './components/ShowList.jsx';
import ShowDetailsModal from './components/ShowDetailsModal.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';

const SEARCH_DELAY_MS = 400;

function App() {
  const { theme, toggleTheme } = useTheme();

  const [shows, setShows] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [query, setQuery] = useState('');
  // { term, results, error } of the last finished search, or null.
  const [searchState, setSearchState] = useState(null);

  // The show in the details window, or null when the window is closed.
  const [selectedShow, setSelectedShow] = useState(null);

  // A blank field resets the debounced value at once, so an old term
  // cannot come back when the user types again within the delay.
  const debouncedQuery = useDebounce(
    query,
    query.trim() ? SEARCH_DELAY_MS : 0,
  );
  // An empty or whitespace-only field shows the catalog at once, without the delay.
  const searchTerm = query.trim() ? debouncedQuery.trim() : '';
  // The last finished search is for another term: a new one is in progress.
  const isSearching = searchTerm !== '' && searchState?.term !== searchTerm;

  useEffect(() => {
    // Ignore the result if the component unmounted before the request finished
    // (StrictMode runs effects twice in development).
    let ignore = false;

    fetchShows()
      .then((data) => {
        if (!ignore) setShows(data);
      })
      .catch((err) => {
        if (!ignore) setError(err);
      })
      .finally(() => {
        if (!ignore) setIsLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    if (!searchTerm) return;

    // Cancels the requests of this search when the term changes.
    const controller = new AbortController();
    // Blocks a late answer of this search from overwriting a newer one.
    let ignore = false;

    async function runSearch() {
      // Ukrainian titles: take the show from the catalog, or load it by id.
      const ids = findUkrainianMatchIds(searchTerm);
      const localRequests = ids.map(
        (id) =>
          shows.find((show) => show.id === id) ??
          fetchShowById(id, controller.signal),
      );

      // Original titles: search the whole TVmaze database.
      let apiError = null;
      const apiRequest = searchShows(searchTerm, controller.signal).catch(
        (err) => {
          apiError = err;
          return [];
        },
      );

      const [localResults, apiShows] = await Promise.all([
        Promise.allSettled(localRequests),
        apiRequest,
      ]);

      const localShows = localResults
        .filter((result) => result.status === 'fulfilled')
        .map((result) => result.value);

      return {
        results: mergeShowsById(localShows, apiShows),
        error: apiError,
      };
    }

    runSearch()
      // Any unexpected error (for example, data in an unexpected shape)
      // ends the search with an error message instead of an endless loader.
      .catch((err) => ({ results: [], error: err }))
      .then(({ results, error: searchError }) => {
        if (!ignore) {
          setSearchState({ term: searchTerm, results, error: searchError });
        }
      });

    return () => {
      ignore = true;
      controller.abort();
    };
  }, [searchTerm, shows]);

  function renderCatalog() {
    return (
      <>
        {isLoading && <Loader />}
        {error && <ErrorMessage />}
        {!isLoading && !error && (
          <ShowList shows={shows} onShowSelect={setSelectedShow} />
        )}
      </>
    );
  }

  function renderSearchResults() {
    if (isSearching) return <Loader />;

    const { results, error: searchError } = searchState;

    if (searchError && results.length === 0) {
      return <ErrorMessage title="Could not search shows." />;
    }

    if (results.length === 0) {
      return <p className="search-empty">No shows found</p>;
    }

    return (
      <>
        {searchError && <ErrorMessage title="Could not search shows." />}
        <ShowList shows={results} onShowSelect={setSelectedShow} />
      </>
    );
  }

  return (
    <div className="page">
      <header className="page__header">
        <div>
          <h1 className="page__title">SearchTVseries</h1>
          <p className="page__subtitle">Discover TV shows from TVmaze</p>
        </div>
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </header>

      <SearchBar value={query} onChange={setQuery} />

      <main>{searchTerm ? renderSearchResults() : renderCatalog()}</main>

      {selectedShow && (
        <ShowDetailsModal
          show={selectedShow}
          onClose={() => setSelectedShow(null)}
        />
      )}
    </div>
  );
}

export default App;
