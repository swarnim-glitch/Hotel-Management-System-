import { useState } from "react";

function BookingForm({ hotel, onBooking }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    guests: 1,
    checkIn: "",
    checkOut: "",
  });

  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.checkIn ||
      !formData.checkOut
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (formData.checkOut <= formData.checkIn) {
      setError("Check-out must be after check-in.");
      return;
    }

    setError("");

    onBooking({
      ...formData,
      guests: Number(formData.guests),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="booking-form">
      <h2>Book Your Stay</h2>

      <input
        type="text"
        name="name"
        placeholder="Your Name"
        value={formData.name}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Email Address"
        value={formData.email}
        onChange={handleChange}
      />

      <input
        type="number"
        name="guests"
        min="1"
        value={formData.guests}
        onChange={handleChange}
      />

      <label>Check-in</label>

      <input
        type="date"
        name="checkIn"
        value={formData.checkIn}
        onChange={handleChange}
      />

      <label>Check-out</label>

      <input
        type="date"
        name="checkOut"
        value={formData.checkOut}
        onChange={handleChange}
      />

      {error && (
        <p style={{ color: "red" }}>
          {error}
        </p>
      )}

      <button type="submit" className="product-button">
        Continue Booking
      </button>
    </form>
  );
}

export default BookingForm;