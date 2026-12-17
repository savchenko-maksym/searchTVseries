import { useEffect, useId, useRef, useState } from 'react';
import { ukrainianTitles } from '../data/ukrainianTitles.js';
import { htmlToParagraphs } from '../utils/html.js';
import './ShowDetailsModal.css';

const UNKNOWN = 'Unknown';

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'long',
  // The API date has no time zone: UTC keeps the same calendar day.
  timeZone: 'UTC',
});

function formatRating(rating) {
  return typeof rating === 'number' ? `★ ${rating.toFixed(1)} / 10` : 'No rating';
}

function formatDate(isoDate) {
  if (!isoDate) return UNKNOWN;
  const date = new Date(`${isoDate}T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? UNKNOWN : dateFormatter.format(date);
}

function formatRuntime(runtime, averageRuntime) {
  if (typeof runtime === 'number' && runtime > 0) return `${runtime} min`;
  if (typeof averageRuntime === 'number' && averageRuntime > 0) {
    return `~${averageRuntime} min`;
  }
  return UNKNOWN;
}

function isWebUrl(url) {
  return typeof url === 'string' && /^https?:\/\//i.test(url);
}

function ShowDetailsModal({ show, onClose }) {
  const dialogRef = useRef(null);
  // Where the last mouse press started: true if on the dark backdrop.
  const pressStartedOutsideRef = useRef(false);
  const titleId = useId();
  const [hasImageError, setHasImageError] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    // The card button that opened the window: focus goes back to it on close.
    const opener = document.activeElement;

    // StrictMode runs this effect twice in development: do not open twice.
    if (!dialog.open) dialog.showModal();

    // Lock the page behind the window. The padding replaces the hidden
    // scrollbar, so the page does not shift sideways.
    const { body } = document;
    const previousOverflow = body.style.overflow;
    const previousPaddingRight = body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;

    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPaddingRight;
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
    };
  }, []);

  function closeDialog() {
    // Fires the dialog's close event, which calls onClose.
    dialogRef.current.close();
  }

  // A click on the backdrop has the <dialog> itself as target; a click on
  // the content has an inner element as target.
  function handleMouseDown(event) {
    pressStartedOutsideRef.current = event.target === event.currentTarget;
  }

  function handleClick(event) {
    if (pressStartedOutsideRef.current && event.target === event.currentTarget) {
      closeDialog();
    }
    pressStartedOutsideRef.current = false;
  }

  const title = show.name || 'Untitled';
  const ukrainianTitle = ukrainianTitles[show.id];
  const genres = show.genres ?? [];
  const posterUrl = show.image?.original || show.image?.medium;
  const showPoster = posterUrl && !hasImageError;
  const paragraphs = htmlToParagraphs(show.summary);

  const details = [
    { label: 'Rating', value: formatRating(show.rating?.average) },
    { label: 'Premiered', value: formatDate(show.premiered) },
    { label: 'Status', value: show.status || UNKNOWN },
    { label: 'Language', value: show.language || UNKNOWN },
    {
      label: 'Runtime',
      value: formatRuntime(show.runtime, show.averageRuntime),
    },
  ];

  return (
    <dialog
      ref={dialogRef}
      className="show-modal"
      aria-labelledby={titleId}
      onClose={onClose}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
    >
      <div className="show-modal__content">
        <button
          type="button"
          className="show-modal__close"
          aria-label="Close"
          onClick={closeDialog}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className="show-modal__layout">
          <div className="show-modal__poster">
            {showPoster ? (
              <img
                className="show-modal__image"
                src={posterUrl}
                alt={title}
                onError={() => setHasImageError(true)}
              />
            ) : (
              <div className="show-modal__placeholder">No poster</div>
            )}
          </div>

          <div className="show-modal__info">
            <h2 id={titleId} className="show-modal__title">
              {title}
            </h2>
            {ukrainianTitle && (
              <p className="show-modal__title-uk" lang="uk">
                {ukrainianTitle}
              </p>
            )}

            {genres.length > 0 ? (
              <ul className="show-modal__genres">
                {genres.map((genre) => (
                  <li key={genre} className="show-modal__genre">
                    {genre}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="show-modal__muted">No genres listed</p>
            )}

            <dl className="show-modal__details">
              {details.map(({ label, value }) => (
                <div key={label} className="show-modal__detail">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <div className="show-modal__summary">
              {paragraphs.length > 0 ? (
                paragraphs.map((text, index) => <p key={index}>{text}</p>)
              ) : (
                <p className="show-modal__muted">No description available</p>
              )}
            </div>

            {isWebUrl(show.url) && (
              <a
                className="show-modal__link"
                href={show.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on TVmaze
              </a>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}

export default ShowDetailsModal;
