import { useState } from 'react';
import { ukrainianTitles } from '../data/ukrainianTitles.js';
import './ShowCard.css';

function ShowCard({ show, onSelect }) {
  const [hasImageError, setHasImageError] = useState(false);

  const title = show.name || 'Untitled';
  const ukrainianTitle = ukrainianTitles[show.id];
  const genres = show.genres ?? [];
  const posterUrl = show.image?.medium;
  const year = show.premiered ? show.premiered.slice(0, 4) : 'Year unknown';
  const rating = show.rating?.average;
  const ratingText = rating != null ? `★ ${rating.toFixed(1)}` : 'No rating';

  const showPoster = posterUrl && !hasImageError;

  return (
    <article className="show-card">
      <div className="show-card__poster">
        {showPoster ? (
          <img
            className="show-card__image"
            src={posterUrl}
            alt={title}
            loading="lazy"
            onError={() => setHasImageError(true)}
          />
        ) : (
          <div className="show-card__placeholder">No poster</div>
        )}
      </div>

      <div className="show-card__body">
        <h2 className="show-card__title">
          {/* Its ::after covers the whole card, so a click anywhere opens the details. */}
          <button
            type="button"
            className="show-card__button"
            aria-haspopup="dialog"
            onClick={() => onSelect(show)}
          >
            {title}
          </button>
        </h2>
        {ukrainianTitle && (
          <p className="show-card__title-uk" lang="uk">
            {ukrainianTitle}
          </p>
        )}
        {genres.length > 0 && (
          <ul className="show-card__genres">
            {genres.map((genre) => (
              <li key={genre} className="show-card__genre">
                {genre}
              </li>
            ))}
          </ul>
        )}
        <div className="show-card__meta">
          <span>{year}</span>
          <span
            className={
              rating != null ? 'show-card__rating' : 'show-card__rating--empty'
            }
          >
            {ratingText}
          </span>
        </div>
      </div>
    </article>
  );
}

export default ShowCard;
