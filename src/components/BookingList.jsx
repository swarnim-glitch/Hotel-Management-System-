function BookingList({ bookings }) {
  if (bookings.length === 0) {
    return <p>No bookings found.</p>;
  }

  return (
    <div className="booking-list">
      {bookings.map((booking) => (
        <div
          className="booking-card"
          key={booking.id}
        >
          <h2>{booking.hotelName}</h2>
          <p>{booking.guestName}</p>
          <p>
            {booking.checkIn} → {booking.checkOut}
          </p>
          <p>
            NPR {booking.totalPrice.toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
}

export default BookingList;