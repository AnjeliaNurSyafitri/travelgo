function MyTrips() {
  const trips = [
    "Bali Adventure",
    "Raja Ampat Diving",
    "Tokyo Tour",
  ];

  return (
    <div>
      <h2>My Trips</h2>

      <p>
        Berikut adalah daftar perjalanan yang telah
        disimpan oleh pengguna:
      </p>

      <ul>
        {trips.map((trip, index) => (
          <li key={index}>{trip}</li>
        ))}
      </ul>
    </div>
  );
}

export default MyTrips;