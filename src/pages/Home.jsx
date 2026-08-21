import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="home">
      <div className="hero">
        <p className="hero-tag">WELCOME TO STAYEASE</p>

        <h1>Find Your Perfect Stay</h1>

        <p>
          Discover comfortable hotels, compare rooms and
          book your perfect stay with ease.
        </p>

        <Link to="/hotels" className="hero-button">
          Explore Hotels
        </Link>
      </div>
    </main>
  );
}

export default Home;