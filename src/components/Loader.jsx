import './Loader.css';

function Loader() {
  return (
    <div className="loader" role="status">
      <span className="loader__spinner" aria-hidden="true"></span>
      <p className="loader__text">Loading shows…</p>
    </div>
  );
}

export default Loader;
