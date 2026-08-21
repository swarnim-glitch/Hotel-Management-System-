import { useState } from "react";

import { hotels } from "../data/hotels";

import HotelList from "../components/HotelList";
import SearchInput from "../components/SearchInput";
import HotelFilter from "../components/HotelFilter";

function Hotels() {
  const [searchText, setSearchText] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedRoomType, setSelectedRoomType] = useState("");
  const [selectedRating, setSelectedRating] = useState("");

  const filteredHotels = hotels.filter((hotel) => {
    const search = searchText.toLowerCase();

    const matchesSearch =
      hotel.name.toLowerCase().includes(search) ||
      hotel.location.toLowerCase().includes(search);

    const matchesLocation =
      selectedLocation === "" ||
      hotel.location === selectedLocation;

    const matchesRoomType =
      selectedRoomType === "" ||
      hotel.roomType === selectedRoomType;

    const matchesRating =
      selectedRating === "" ||
      hotel.rating >= Number(selectedRating);

    return (
      matchesSearch &&
      matchesLocation &&
      matchesRoomType &&
      matchesRating
    );
  });

  return (
    <main>
      <h1>Find Your Hotel</h1>

      <div className="controls">
        <SearchInput
          searchText={searchText}
          setSearchText={setSearchText}
        />

        <HotelFilter
          hotels={hotels}
          selectedLocation={selectedLocation}
          setSelectedLocation={setSelectedLocation}
          selectedRoomType={selectedRoomType}
          setSelectedRoomType={setSelectedRoomType}
          selectedRating={selectedRating}
          setSelectedRating={setSelectedRating}
        />
      </div>

      <HotelList hotels={filteredHotels} />
    </main>
  );
}

export default Hotels;