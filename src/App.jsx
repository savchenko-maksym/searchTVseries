import { useEffect, useState } from 'react';
import { fetchShows } from './api/tvmaze.js';
import Loader from './components/Loader.jsx';
import ErrorMessage from './components/ErrorMessage.jsx';
import ShowList from './components/ShowList.jsx';

function App() {
  const [shows, setShows] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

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

  return (
    <div className="page">
      <header className="page__header">
        <h1 className="page__title">SearchTVseries</h1>
        <p className="page__subtitle">Discover TV shows from TVmaze</p>
      </header>

      <main>
        {isLoading && <Loader />}
        {error && <ErrorMessage />}
        {!isLoading && !error && <ShowList shows={shows} />}
      </main>
    </div>
  );
}

export default App;
