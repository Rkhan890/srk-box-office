
import { useMemo, useState } from "react";
import { Search, Film, CalendarDays } from "lucide-react";
import { movies, moviePosters } from "../data/Movies";
import { Link } from "react-router-dom";
import MoviePoster from "../components/MoviePoster";
import "../styles/Movies.css";

export default function Movies() {
  const [search, setSearch] = useState("");
  const [decade, setDecade] = useState("All");
  const [category, setCategory] = useState("All");

  const decades = ["All", "1990s", "2000s", "2010s", "2020s"];

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchesSearch = movie.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesDecade =
        decade === "All" ||
        Math.floor(movie.year / 10) * 10 ===
          Number(decade.slice(0, 4));

      const matchesCategory =
        category === "All" || movie.category === category;

      return matchesSearch && matchesDecade && matchesCategory;
    });
  }, [search, decade, category]);

  return (
    <section className="movies-section" id="movies">
      <div className="movies-heading">
        <span>THE CINEMATIC JOURNEY</span>
        <h2>
          THE <strong>FILMOGRAPHY</strong>
        </h2>
        <p>
          Explore the movies that shaped an extraordinary legacy.
        </p>
      </div>

      <div className="movies-toolbar">
        <div className="movie-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search an SRK movie..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="movie-filters">
          <select
            value={decade}
            onChange={(e) => setDecade(e.target.value)}
          >
            {decades.map((item) => (
              <option key={item} value={item}>
                {item === "All" ? "All decades" : item}
              </option>
            ))}
          </select>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {["All", "Lead", "Appearance", "Voice", "Upcoming"].map(
              (item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All roles" : item}
                </option>
              )
            )}
          </select>
        </div>
      </div>

      <div className="movies-result">
        <Film size={16} />
        Showing <strong>{filteredMovies.length}</strong> titles
      </div>

      <div className="movies-grid">
        {filteredMovies.map((movie) => (
          <Link
            to={`/movies/${movie.id}`}
            className="movie-card"
            key={movie.id}
          >
            <div className="movie-card-poster">
              <MoviePoster
                src={moviePosters[movie.id]}
                title={movie.title}
              />

              {movie.category === "Upcoming" && (
                <span className="upcoming-tag">UPCOMING</span>
              )}
            </div>

            <div className="movie-info">
              <div className="movie-year">
                <CalendarDays size={13} />
                {movie.year}
              </div>

              <h3>{movie.title}</h3>

              <span className="movie-category">
                {movie.category}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {filteredMovies.length === 0 && (
        <div className="movies-empty">
          No movies found. Try another search.
        </div>
      )}
    </section>
  );
}
