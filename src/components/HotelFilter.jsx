function HotelFilter({
  hotels,
  selectedLocation,
  setSelectedLocation,
  selectedRoomType,
  setSelectedRoomType,
  selectedRating,
  setSelectedRating,
}) {
  const locations = [
    ...new Set(hotels.map((hotel) => hotel.location)),
  ];

  const roomTypes = [
    ...new Set(hotels.map((hotel) => hotel.roomType)),
  ];

  return (
    <div className="filters">
      <select
        value={selectedLocation}
        onChange={(e) => setSelectedLocation(e.target.value)}
      >
        <option value="">All Locations</option>

        {locations.map((location) => (
          <option key={location} value={location}>
            {location}
          </option>
        ))}
      </select>

      <select
        value={selectedRoomType}
        onChange={(e) => setSelectedRoomType(e.target.value)}
      >
        <option value="">All Room Types</option>

        {roomTypes.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>

      <select
        value={selectedRating}
        onChange={(e) => setSelectedRating(e.target.value)}
      >
        <option value="">All Ratings</option>
        <option value="4">4+ Stars</option>
        <option value="4.5">4.5+ Stars</option>
      </select>
    </div>
  );
}

export default HotelFilter;