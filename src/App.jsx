import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Hotels from "./pages/Hotels";
import HotelDetails from "./pages/HotelDetails";
import Booking from "./pages/Booking";

import { BookingProvider } from "./context/BookingContext";

function App() {
  return (
    <BookingProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hotels" element={<Hotels />} />
          <Route
            path="/hotels/:id"
            element={<HotelDetails />}
          />
          <Route
            path="/book/:id"
            element={<Booking />}
          />
        </Routes>
      </BrowserRouter>
    </BookingProvider>
  );
}

export default App;