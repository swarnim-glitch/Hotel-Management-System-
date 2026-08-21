import { Link, useParams } from "react-router-dom";
import { hotels } from "../data/hotels";

function HotelDetails() {
  const { id } = useParams();

  const hotel = hotels.find(
    (hotel) => hotel.id === Number(id)
  );

  if (!hotel) {
    return (
      <main style={{ padding: "40px" }}>
        <h1>Hotel Not Found</h1>
        <Link to="/hotels">Back to Hotels</Link>
      </main>
    );
  }

  return (
    <main className="details-page">
      <div>
        <div
          style={{
            height: "350px",
            borderRadius: "15px",
            background: "#f3f3f3",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "80px",
          }}
        >
          🏨
        </div>
      </div>

      <div className="details-info">
        <h1>{hotel.name}</h1>

        <h2>
          NPR {hotel.pricePerNight} / night
        </h2>

        <p>📍 {hotel.location}</p>

        <p>⭐ {hotel.rating} rating</p>

        <p>🛏️ Room Type: {hotel.roomType}</p>

        <p>
          Available Rooms: {hotel.availableRooms}
        </p>

        <p>{hotel.description}</p>

        {hotel.availableRooms > 0 ? (
          <Link
            to={`/book/${hotel.id}`}
            className="product-button"
          >
            Book This Hotel
          </Link>
        ) : (
          <p style={{ color: "red", fontWeight: "bold" }}>
            No rooms available
          </p>
        )}

        <br />

        <Link to="/hotels">
          ← Back to Hotels
        </Link>
      </div>
    </main>
  );
}

export default HotelDetails;