import './SearchBar.css';

function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <input
        className="search-bar__input"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search TV shows..."
        aria-label="Search TV shows"
      />
    </div>
  );
}

export default SearchBar;
