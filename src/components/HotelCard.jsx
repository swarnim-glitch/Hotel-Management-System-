import { Link } from "react-router-dom";

function HotelCard({ hotel }) {
  return (
    <div className="hotel-card">
      <div className="hotel-image">🏨</div>

      <div className="hotel-content">
        <h2>{hotel.name}</h2>

        <p>📍 {hotel.location}</p>

        <p>🛏️ {hotel.roomType}</p>

        <p>⭐ {hotel.rating}</p>

        <h3>NPR {hotel.pricePerNight} / night</h3>

        <p>{hotel.description}</p>

        <p>
          <strong>{hotel.availableRooms}</strong> rooms available
        </p>

        <Link
          to={`/hotels/${hotel.id}`}
          className="hotel-button"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default HotelCard;