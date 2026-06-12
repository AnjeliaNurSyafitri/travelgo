import { useParams } from "react-router-dom";
import { destinations } from "../data/destinationData";

function DestinationDetail() {

  const { id } = useParams();

  const destination = destinations.find(
    (item) => item.id === Number(id)
  );

  if (!destination) {
    return <h2>Destination Not Found</h2>;
  }

  return (
    <div className="detail-page">

      <img
        src={destination.image}
        alt={destination.name}
      />

      <h1>{destination.name}</h1>

      <h3>{destination.location}</h3>

      <p>{destination.description}</p>

    </div>
  );
}

export default DestinationDetail;