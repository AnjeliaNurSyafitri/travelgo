import { Link } from "react-router-dom";
import { destinations } from "../data/destinationData";

function Destinations() {
  return (
    <div className="destination-page">

      <h1>Destinasi Populer</h1>

      <div className="destination-container">

        {destinations.map((destination) => (
          <div
            key={destination.id}
            className="destination-card"
          >

            <img
              src={destination.image}
              alt={destination.name}
            />

            <h3>{destination.name}</h3>

            <p>{destination.location}</p>

            <Link
              to={`/destinations/${destination.id}`}
            >
              <button>View Detail</button>
            </Link>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Destinations;