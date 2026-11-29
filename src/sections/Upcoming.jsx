
import { motion } from "framer-motion";
import {
  Crown,
  CalendarDays,
  Clapperboard,
  ArrowUpRight,
  Play,
  Sparkles,
  Film,
} from "lucide-react";

import movies from "../data/movies";
import "./Upcoming.css";

const KING_VIDEO_ID = "Uu2QK9Z9X5E";

function PosterArtwork({ movie, className = "" }) {
  return (
    <div className={`upcoming-artwork ${className}`}>
      {movie.poster && (
        <img
          className="upcoming-artwork-image"
          src={movie.poster}
          alt={`${movie.title} movie poster`}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      )}

      <div className="upcoming-artwork-fallback">
        <Crown size={38} strokeWidth={1.2} />
        <span>THE NEXT CHAPTER</span>
        <strong>{movie.title}</strong>
        <span className="artwork-year">{movie.year}</span>
      </div>

      <div className="upcoming-artwork-overlay" />

      <div className="artwork-corner">
        <Crown size={15} />
      </div>

      <div className="artwork-bottom">
        <span>SHAH RUKH KHAN</span>
        <h3>{movie.title}</h3>
        <p>{movie.year} · UPCOMING</p>
      </div>
    </div>
  );
}

function Upcoming() {
  const upcomingMovies = movies.filter(
    (movie) => movie.verdict === "Unreleased"
  );

  const kingMovie = upcomingMovies.find(
    (movie) => movie.title.toLowerCase() === "king"
  );

  const otherMovies = upcomingMovies.filter(
    (movie) => movie.title.toLowerCase() !== "king"
  );

  return (
    <section className="upcoming" id="upcoming">
      <div className="upcoming-container">

        {/* HEADING */}

        <motion.div
          className="upcoming-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="upcoming-eyebrow">
            <Sparkles size={13} />
            THE NEXT CHAPTER
          </span>

          <h2>
            What's <span>Coming Next</span>
          </h2>

          <p>
            The future of cinema. The next era of the King.
            Discover the upcoming big-screen experiences.
          </p>
        </motion.div>

        {/* KING FEATURE */}

        {kingMovie && (
          <motion.article
            className="king-upcoming-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8 }}
          >
            <div className="king-card-topline">
              <div className="king-card-brand">
                <Crown size={17} />
                <span>SRK BOX OFFICE ARCHIVE</span>
              </div>

              <span className="king-release-badge">
                <span className="king-status-dot" />
                UPCOMING RELEASE
              </span>
            </div>

            {/* FEATURE CONTENT */}

            <div className="king-feature-grid">

              {/* POSTER */}

              <motion.div
                className="king-poster-column"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35 }}
              >
                <PosterArtwork
                  movie={kingMovie}
                  className="king-poster-art"
                />

                <div className="king-poster-note">
                  <Sparkles size={13} />
                  <span>THE NEXT BIG SCREEN EVENT</span>
                </div>
              </motion.div>

              {/* MOVIE DETAILS */}

              <div className="king-feature-info">

                <span className="king-kicker">
                  SHAH RUKH KHAN
                </span>

                <h3 className="king-feature-title">
                  KING<span>.</span>
                </h3>

                <div className="king-title-underline" />

                <p className="king-feature-description">
                  One name. One legacy. A new cinematic era.

                  Shah Rukh Khan returns in a powerful new
                  chapter of his legendary journey.
                </p>

                <div className="king-details-grid">

                  <div className="king-detail">
                    <CalendarDays size={17} />

                    <div>
                      <span>RELEASE</span>
                      <strong>{kingMovie.year}</strong>
                    </div>
                  </div>

                  <div className="king-detail">
                    <Clapperboard size={17} />

                    <div>
                      <span>STATUS</span>
                      <strong>UPCOMING</strong>
                    </div>
                  </div>

                </div>

                <div className="king-feature-tagline">
                  <Crown size={16} />
                  <span>THE LEGACY CONTINUES</span>
                </div>

              </div>
            </div>

            {/* VIDEO SECTION */}

            <div className="king-video-section">

              <div className="king-video-heading">
                <div>
                  <span className="king-video-eyebrow">
                    <Play size={13} fill="currentColor" />
                    EXCLUSIVE MOMENT
                  </span>

                  <h4>Witness the arrival of KING</h4>
                </div>

                <a
                  href={`https://www.youtube.com/watch?v=${KING_VIDEO_ID}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="king-youtube-link"
                >
                  YouTube
                  <ArrowUpRight size={15} />
                </a>
              </div>

              <div className="king-video-frame">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${KING_VIDEO_ID}?rel=0&modestbranding=1`}
                  title="KING Official Title Reveal - Shah Rukh Khan"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              <div className="king-video-bottom">
                <span>
                  <span className="king-video-dot" />
                  OFFICIAL TITLE REVEAL
                </span>

                <span>SHAH RUKH KHAN · KING</span>
              </div>

            </div>

          </motion.article>
        )}

        {/* OTHER UPCOMING MOVIES */}

        {otherMovies.map((movie, index) => (
          <motion.article
            className="upcoming-card"
            key={movie.id}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.6,
              delay: Math.min(index * 0.08, 0.3),
            }}
          >
            <div className="upcoming-card-poster">
              <PosterArtwork movie={movie} />

              <span className="upcoming-floating-label">
                <span className="upcoming-live-dot" />
                COMING SOON
              </span>
            </div>

            <div className="upcoming-card-info">

              <span className="upcoming-info-label">
                <Film size={15} />
                UPCOMING RELEASE
              </span>

              <h3>{movie.title}</h3>

              <p>
                A new cinematic chapter awaits.
                The next big-screen experience is on its way.
              </p>

              <div className="upcoming-meta">

                <div>
                  <CalendarDays size={17} />
                  <span>Release Year</span>
                  <strong>{movie.year}</strong>
                </div>

                <div>
                  <Crown size={17} />
                  <span>Archive Status</span>
                  <strong>Upcoming</strong>
                </div>

              </div>

              <div className="upcoming-card-bottom">
                <span>THE LEGACY CONTINUES</span>
                <ArrowUpRight size={19} />
              </div>

            </div>
          </motion.article>
        ))}

        {/* EMPTY STATE */}

        {upcomingMovies.length === 0 && (
          <div className="upcoming-empty">
            <Crown size={28} />
            <p>More upcoming movies will be added soon.</p>
          </div>
        )}

      </div>
    </section>
  );
}

export default Upcoming;
