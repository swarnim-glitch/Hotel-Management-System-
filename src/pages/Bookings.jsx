import { useBookings } from "../context/BookingContext";

function Bookings() {
  const { bookings, removeBooking } = useBookings();

  if (bookings.length === 0) {
    return (
      <main>
        <h1>My Bookings</h1>
        <p>No bookings yet.</p>
      </main>
    );
  }

  return (
    <main>
      <h1>My Bookings</h1>

      <div className="booking-list">
        {bookings.map((booking) => (
          <div
            className="booking-card"
            key={booking.id}
          >
            <h2>{booking.hotelName}</h2>

            <p>📍 {booking.location}</p>

            <p>
              👤 Guest: {booking.guestName}
            </p>

            <p>
              📅 {booking.checkIn} → {booking.checkOut}
            </p>

            <p>
              🛏️ Rooms: {booking.rooms}
            </p>

            <p>
              👥 Guests: {booking.guests}
            </p>

            <h3>
              Total: NPR{" "}
              {booking.totalPrice.toLocaleString()}
            </h3>

            <button
              className="remove-button"
              onClick={() =>
                removeBooking(booking.id)
              }
            >
              Cancel Booking
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Bookings;