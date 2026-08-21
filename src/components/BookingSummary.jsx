function BookingSummary({ booking }) {
  return (
    <div className="booking-summary">
      <h2>Booking Summary</h2>

      <p>Hotel: {booking.hotelName}</p>
      <p>Guest: {booking.guestName}</p>
      <p>Check-in: {booking.checkIn}</p>
      <p>Check-out: {booking.checkOut}</p>
      <p>Nights: {booking.nights}</p>
      <p>Rooms: {booking.rooms}</p>

      <h3>
        Total: NPR {booking.totalPrice}
      </h3>
    </div>
  );
}

export default BookingSummary;