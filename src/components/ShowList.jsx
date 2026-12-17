import ShowCard from './ShowCard.jsx';
import './ShowList.css';

function ShowList({ shows }) {
  return (
    <ul className="show-list">
      {shows.map((show) => (
        <li key={show.id}>
          <ShowCard show={show} />
        </li>
      ))}
    </ul>
  );
}

export default ShowList;
