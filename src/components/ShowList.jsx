import ShowCard from './ShowCard.jsx';
import './ShowList.css';

function ShowList({ shows, onShowSelect }) {
  return (
    <ul className="show-list">
      {shows.map((show) => (
        <li key={show.id}>
          <ShowCard show={show} onSelect={onShowSelect} />
        </li>
      ))}
    </ul>
  );
}

export default ShowList;
