import { useParams, useNavigate } from "react-router-dom";
import { hotels } from "../data/hotels";
import BookingForm from "../components/BookingForm";
import { useBookings } from "../context/BookingContext";

function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { addBooking } = useBookings();

  const hotel = hotels.find(
    (hotel) => hotel.id === Number(id)
  );

  if (!hotel) {
    return <h1>Hotel not found</h1>;
  }

  const handleBooking = (formData) => {
    const booking = {
      id: Date.now(),
      hotelName: hotel.name,
      location: hotel.location,
      pricePerNight: hotel.pricePerNight,
      ...formData,
    };

    addBooking(booking);

    navigate("/bookings");
  };

  return (
    <main className="booking-page">
      <h1>{hotel.name}</h1>

      <p>📍 {hotel.location}</p>

      <p>
        NPR {hotel.pricePerNight} / night
      </p>

      <BookingForm
        hotel={hotel}
        onBooking={handleBooking}
      />
    </main>
  );
}

export default Booking;