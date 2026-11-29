
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Film,
  CalendarDays,
  IndianRupee,
  Globe2,
  TrendingUp,
  Trophy,
} from "lucide-react";

import "./MovieDetailsModal.css";

const formatCr = (value) =>
  value == null
    ? "Not available"
    : `₹${value.toLocaleString("en-IN")} Cr`;

const formatUSD = (value) =>
  value == null
    ? "Not available"
    : `$${value.toFixed(2)} Million`;

function MovieDetailsModal({ movie, onClose }) {
  useEffect(() => {
    if (!movie) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [movie, onClose]);

  return (
    <AnimatePresence>
      {movie && (
        <motion.div
          className="movie-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="movie-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="movie-modal-title"
            initial={{ opacity: 0, y: 35, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 25, scale: 0.97 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="movie-modal-close"
              onClick={onClose}
              aria-label="Close movie details"
            >
              <X size={20} />
            </button>

            <div className="movie-modal-content">
              <div className="movie-modal-poster">
                {movie.poster ? (
                  <img
                    src={movie.poster}
                    alt={`${movie.title} poster`}
                  />
                ) : (
                  <div className="modal-poster-placeholder">
                    <Film size={48} />
                    <span>{movie.year}</span>
                    <h3>{movie.title}</h3>
                    <small>SHAH RUKH KHAN</small>
                  </div>
                )}
              </div>

              <div className="movie-modal-info">
                <span className="movie-modal-eyebrow">
                  SRK BOX OFFICE ARCHIVE
                </span>

                <h2 id="movie-modal-title">{movie.title}</h2>

                <div className="movie-modal-year">
                  <CalendarDays size={16} />
                  <span>{movie.year}</span>
                  <span className="modal-year-divider">•</span>
                  <span>Shah Rukh Khan</span>
                </div>

                <div
                  className={`modal-verdict verdict-${movie.verdict
                    .toLowerCase()
                    .replaceAll(" ", "-")}`}
                >
                  <Trophy size={15} />
                  {movie.verdict}
                </div>

                <div className="movie-modal-divider" />

                <h3 className="modal-stats-heading">
                  Box Office Performance
                </h3>

                <div className="movie-modal-stats">
                  <div className="modal-stat">
                    <div className="modal-stat-icon">
                      <IndianRupee size={18} />
                    </div>
                    <div>
                      <span>INDIA NET</span>
                      <strong>{formatCr(movie.indiaNet)}</strong>
                    </div>
                  </div>

                  <div className="modal-stat">
                    <div className="modal-stat-icon">
                      <Globe2 size={18} />
                    </div>
                    <div>
                      <span>WORLDWIDE GROSS</span>
                      <strong>
                        {movie.worldwideIsLowerBound ? "≥ " : ""}
                        {formatCr(movie.worldwideGross)}
                      </strong>
                    </div>
                  </div>

                  <div className="modal-stat">
                    <div className="modal-stat-icon">
                      <TrendingUp size={18} />
                    </div>
                    <div>
                      <span>OPENING DAY</span>
                      <strong>{formatCr(movie.openingDay)}</strong>
                    </div>
                  </div>

                  <div className="modal-stat">
                    <div className="modal-stat-icon">
                      <Globe2 size={18} />
                    </div>
                    <div>
                      <span>OVERSEAS GROSS</span>
                      <strong>{formatUSD(movie.overseasUSD)}</strong>
                    </div>
                  </div>
                </div>

                <p className="movie-modal-note">
                  Collection figures are displayed as recorded
                  in the archive. All Indian currency figures
                  are in ₹ crore.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default MovieDetailsModal;
