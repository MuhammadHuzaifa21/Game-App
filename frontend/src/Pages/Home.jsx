import { Link } from "react-router-dom";
// import hero from "../Data/Hero.json";
// import Game from "../Data/Games.json";
import GameCard from "../Components/GameCard";
import axios from "axios";
import { useEffect, useState } from "react";

function Home() {
  const [games, setGames] = useState([]);

  const fetchGames = async () => {
    try {
      const result = await axios.get("http://localhost:3000/api/games");

      setGames(result.data.data);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    fetchGames();
  }, []);

  return (
    <>
      {/* Hero Section with Gaming Background */}
      <div
        className="position-relative"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          maxHeight: "600px",
        }}
      >
        {/* Dark overlay for better text readability */}
        <div
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.6)" }}
        ></div>

        <div className="container py-5 position-relative" style={{ zIndex: 1 }}>
          <div className="row align-items-center min-vh-75 mg-5">
            <div className="col-lg-6">
              <p className="display-6 text-white">Welcome to</p>
              <h1 className="display-3 fw-bold text-white">Games Hub</h1> <br />
              <p className="lead fs-4 text-light">
                Find your favorite game and Order now!
              </p>
              <button className="btn btn-primary btn-lg px-3 mt-3 shadow">
                <Link className="nav-link fw-semibold" to="/allGames">
                  Explore
                </Link>
              </button>
            </div>

            <div className="col-lg-6">
              <div
                id="carouselExampleAutoplaying"
                className="carousel slide"
                data-bs-ride="carousel"
              >
                <div className="carousel-inner rounded-4 shadow-lg">
                  {games.map((item) => {
                    <div className="carousel-item active">
                      <img
                        src={item.image}
                        className="d-block w-100"
                        alt={item.name}
                      />
                    </div>;
                  })}
                </div>
                ;
                <button
                  className="carousel-control-prev"
                  type="button"
                  data-bs-target="#carouselExampleAutoplaying"
                  data-bs-slide="prev"
                >
                  <span
                    className="carousel-control-prev-icon"
                    aria-hidden="true"
                  ></span>
                  <span className="visually-hidden">Previous</span>
                </button>
                <button
                  className="carousel-control-next"
                  type="button"
                  data-bs-target="#carouselExampleAutoplaying"
                  data-bs-slide="next"
                >
                  <span
                    className="carousel-control-next-icon"
                    aria-hidden="true"
                  ></span>
                  <span className="visually-hidden">Next</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container">
        <div className="row g-3 mt-2">
          {games
            .filter((item) => item.id < 9)
            .map((item) => (
              <GameCard prop={item} key={item.id} />
            ))}
        </div>
      </div>
    </>
  );
}

export default Home;
