import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  Film,
  X,
  ChevronDown,
} from "lucide-react";

import movies from "../data/movies";
import MovieDetailsModal from "../components/MovieDetailsModal";
import "./Filmography.css";

const INITIAL_MOVIES = 12;
const LOAD_MORE_COUNT = 12;

const verdicts = [
  "All Verdicts",
  "All-Time Blockbuster",
  "Blockbuster",
  "Superhit",
  "Hit",
  "Semi Hit",
  "Above Average",
  "Average",
  "Below Average",
  "Flop",
  "Disaster",
  "Unreleased",
];

const sortOptions = [
  { label: "Latest First", value: "latest" },
  { label: "Oldest First", value: "oldest" },
  { label: "A to Z", value: "az" },
  { label: "Z to A", value: "za" },
];

function Filmography() {
  const [search, setSearch] = useState("");
  const [selectedYear, setSelectedYear] = useState("All Years");
  const [selectedVerdict, setSelectedVerdict] = useState("All Verdicts");
  const [sortBy, setSortBy] = useState("latest");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [visibleCount, setVisibleCount] = useState(INITIAL_MOVIES);

  const years = useMemo(
    () => [
      "All Years",
      ...new Set(movies.map((movie) => movie.year)),
    ],
    []
  );

  const filteredMovies = useMemo(() => {
    let result = [...movies];

    // SEARCH
    if (search.trim()) {
      const query = search.toLowerCase().trim();

      result = result.filter((movie) =>
        movie.title.toLowerCase().includes(query)
      );
    }

    // YEAR FILTER
    if (selectedYear !== "All Years") {
      result = result.filter(
        (movie) => movie.year === Number(selectedYear)
      );
    }

    // VERDICT FILTER
    if (selectedVerdict !== "All Verdicts") {
      result = result.filter(
        (movie) => movie.verdict === selectedVerdict
      );
    }

    // SORTING
    if (sortBy === "latest") {
      result.sort((a, b) => b.year - a.year || b.id - a.id);
    } else if (sortBy === "oldest") {
      result.sort((a, b) => a.year - b.year || a.id - b.id);
    } else if (sortBy === "az") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "za") {
      result.sort((a, b) => b.title.localeCompare(a.title));
    }

    return result;
  }, [search, selectedYear, selectedVerdict, sortBy]);

  const displayedMovies = filteredMovies.slice(0, visibleCount);

  const remainingMovies =
    filteredMovies.length - displayedMovies.length;

  const loadMoreMovies = () => {
    setVisibleCount((prev) =>
      Math.min(prev + LOAD_MORE_COUNT, filteredMovies.length)
    );
  };

  const resetPagination = () => {
    setVisibleCount(INITIAL_MOVIES);
  };

  const clearFilters = () => {
    setSearch("");
    setSelectedYear("All Years");
    setSelectedVerdict("All Verdicts");
    setSortBy("latest");
    setVisibleCount(INITIAL_MOVIES);
  };

  const hasActiveFilters =
    search.trim() !== "" ||
    selectedYear !== "All Years" ||
    selectedVerdict !== "All Verdicts" ||
    sortBy !== "latest";

  return (
    <>
      <section className="filmography" id="filmography">
        <div className="filmography-container">

          {/* SECTION HEADING */}
          <motion.div
            className="filmography-heading"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="filmography-eyebrow">
              THE CINEMATIC JOURNEY
            </span>

            <h2>
              The Complete <span>Filmography</span>
            </h2>

            <p>
              Explore the movies, milestones and box office journey
              of Shah Rukh Khan.
            </p>
          </motion.div>

          {/* SEARCH & FILTERS */}
          <div className="filmography-toolbar">

            {/* SEARCH */}
            <div className="filmography-search">
              <Search size={19} />

              <input
                type="text"
                placeholder="Search movies..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  resetPagination();
                }}
                aria-label="Search movies"
              />

              {search && (
                <button
                  className="search-clear"
                  type="button"
                  onClick={() => {
                    setSearch("");
                    resetPagination();
                  }}
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <div className="filmography-filters">

              {/* YEAR FILTER */}
              <div className="filter-select">
                <SlidersHorizontal size={16} />

                <select
                  value={selectedYear}
                  onChange={(e) => {
                    setSelectedYear(e.target.value);
                    resetPagination();
                  }}
                  aria-label="Filter by year"
                >
                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>

              {/* VERDICT FILTER */}
              <div className="filter-select">
                <select
                  value={selectedVerdict}
                  onChange={(e) => {
                    setSelectedVerdict(e.target.value);
                    resetPagination();
                  }}
                  aria-label="Filter by verdict"
                >
                  {verdicts.map((verdict) => (
                    <option key={verdict} value={verdict}>
                      {verdict}
                    </option>
                  ))}
                </select>
              </div>

              {/* SORT */}
              <div className="filter-select">
                <select
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    resetPagination();
                  }}
                  aria-label="Sort movies"
                >
                  {sortOptions.map((option) => (
                    <option
                      key={option.value}
                      value={option.value}
                    >
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

            </div>
          </div>

          {/* RESULTS BAR */}
          <div className="filmography-results">

            <div className="results-count">
              <Film size={17} />

              <span>
                Showing{" "}
                <strong>{displayedMovies.length}</strong> of{" "}
                <strong>{filteredMovies.length}</strong> movies
              </span>
            </div>

            {hasActiveFilters && (
              <button
                className="clear-filters"
                type="button"
                onClick={clearFilters}
              >
                Clear filters <X size={15} />
              </button>
            )}

          </div>

          {/* MOVIE GRID */}
          {filteredMovies.length > 0 ? (
            <>
              <motion.div
                layout
                className="filmography-grid"
              >
                {displayedMovies.map((movie, index) => (
                  <motion.button
                    layout
                    type="button"
                    key={movie.id}
                    className="movie-card"
                    onClick={() => setSelectedMovie(movie)}
                    aria-label={`View details for ${movie.title}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: Math.min(index % LOAD_MORE_COUNT, 5) * 0.035,
                    }}
                  >
                    <div className="movie-poster">

                      {movie.poster ? (
                        <img
                          src={movie.poster}
                          alt={`${movie.title} poster`}
                          loading="lazy"
                        />
                      ) : (
                        <div className="poster-placeholder">
                          <span className="poster-year">
                            {movie.year}
                          </span>

                          <Film size={34} strokeWidth={1.3} />

                          <h3>{movie.title}</h3>

                          <span className="poster-caption">
                            SHAH RUKH KHAN
                          </span>
                        </div>
                      )}

                      <span className="movie-year">
                        {movie.year}
                      </span>
                    </div>

                    <div className="movie-card-info">
                      <h3>{movie.title}</h3>

                      <span
                        className={`movie-verdict verdict-${movie.verdict
                          .toLowerCase()
                          .replaceAll(" ", "-")}`}
                      >
                        {movie.verdict}
                      </span>
                    </div>
                  </motion.button>
                ))}
              </motion.div>

              {/* LOAD MORE */}
              {remainingMovies > 0 && (
                <motion.div
                  className="filmography-load-more"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="load-more-info">
                    <span>
                      Showing {displayedMovies.length} of{" "}
                      {filteredMovies.length} movies
                    </span>

                    <div className="load-more-progress">
                      <span
                        style={{
                          width: `${
                            (displayedMovies.length /
                              filteredMovies.length) *
                            100
                          }%`,
                        }}
                      />
                    </div>
                  </div>

                  <motion.button
                    className="load-more-button"
                    type="button"
                    onClick={loadMoreMovies}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <span>
                      Load More Movies
                      <small>
                        {Math.min(
                          LOAD_MORE_COUNT,
                          remainingMovies
                        )}{" "}
                        more to explore
                      </small>
                    </span>

                    <ChevronDown size={19} />
                  </motion.button>
                </motion.div>
              )}

              {/* ALL MOVIES EXPLORED */}
              {remainingMovies === 0 &&
                filteredMovies.length > INITIAL_MOVIES && (
                  <motion.div
                    className="filmography-complete"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <span className="complete-line" />

                    <p>
                      You've explored the complete filmography
                    </p>

                    <span className="complete-line" />
                  </motion.div>
                )}

            </>
          ) : (
            /* EMPTY STATE */
            <div className="filmography-empty">
              <Search size={34} />

              <h3>No movies found</h3>

              <p>
                Try another movie name or change your filters.
              </p>

              <button
                type="button"
                onClick={clearFilters}
              >
                Reset filters
              </button>
            </div>
          )}

        </div>
      </section>

      {/* MOVIE DETAILS MODAL */}
      <MovieDetailsModal
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
      />
    </>
  );
}

export default Filmography;