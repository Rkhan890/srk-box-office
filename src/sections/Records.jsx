
import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Trophy,
  IndianRupee,
  Globe2,
  TrendingUp,
  Crown,
  Medal,
  ArrowUpRight,
  Star,
  Film,
  Sparkles,
} from "lucide-react";

import movies from "../data/movies";
import "./Records.css";

/* =========================================
   OPTIMIZED LOCAL POSTER MAP
========================================= */

const posterFiles = import.meta.glob(
  "../assets/posters/*.{jpg,jpeg,png,webp}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

const normalizeTitle = (value = "") =>
  value.toLowerCase().replace(/[^a-z0-9]/g, "");

const posterMap = Object.entries(posterFiles).reduce(
  (map, [path, image]) => {
    const filename = path
      .split("/")
      .pop()
      .replace(/\.(jpg|jpeg|png|webp)$/i, "")
      .replace(/poster|movie|official/gi, "");

    map[normalizeTitle(filename)] = image;
    return map;
  },
  {}
);

const getPoster = (title = "") => {
  const target = normalizeTitle(title);

  if (!target) return null;

  if (posterMap[target]) return posterMap[target];

  const matchedKey = Object.keys(posterMap).find(
    (key) =>
      key.length > 2 &&
      (key.includes(target) || target.includes(key))
  );

  return matchedKey ? posterMap[matchedKey] : null;
};

/* =========================================
   FORMATTERS
========================================= */

const formatCr = (value) =>
  value == null
    ? "—"
    : `₹${value.toLocaleString("en-IN", {
        maximumFractionDigits: 2,
      })} Cr`;

const formatUSD = (value) =>
  value == null ? "—" : `$${value.toFixed(2)}M`;

/* =========================================
   POSTER COMPONENT
========================================= */

function PosterImage({ title, poster, className = "" }) {
  return (
    <div className={`records-poster ${className}`}>
      {poster ? (
        <img
          src={poster}
          alt={`${title} movie poster`}
          loading="lazy"
          decoding="async"
          onError={(event) => {
            event.currentTarget.style.display = "none";
            event.currentTarget.nextElementSibling.style.display =
              "flex";
          }}
        />
      ) : null}

      <div
        className="records-poster-fallback"
        style={{ display: poster ? "none" : "flex" }}
      >
        <Film size={24} />

        <span>SRK</span>

        <strong>{title}</strong>

        <small>BOX OFFICE ARCHIVE</small>
      </div>
    </div>
  );
}

/* =========================================
   RECORDS SECTION
========================================= */

function Records() {
  const reduceMotion = useReducedMotion();

  const animation = (delay = 0) => ({
    initial: reduceMotion
      ? false
      : { opacity: 0, y: 24 },
    whileInView: reduceMotion
      ? undefined
      : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: {
      duration: reduceMotion ? 0 : 0.55,
      delay: reduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  const releasedMovies = useMemo(
    () =>
      movies.filter(
        (movie) => movie.verdict !== "Unreleased"
      ),
    []
  );

  /* =========================================
     RECORD HOLDERS
  ========================================= */

  const records = useMemo(() => {
    const getLeader = (key) =>
      releasedMovies.reduce((best, movie) => {
        if (movie[key] == null) return best;

        return movie[key] > (best?.[key] ?? -1)
          ? movie
          : best;
      }, null);

    return {
      indiaLeader: getLeader("indiaNet"),
      worldwideLeader: getLeader("worldwideGross"),
      openingLeader: getLeader("openingDay"),
      overseasLeader: getLeader("overseasUSD"),
    };
  }, [releasedMovies]);

  /* =========================================
     TOP 5 OPENING DAY
  ========================================= */

  const openingLeaders = useMemo(
    () =>
      releasedMovies
        .filter((movie) => movie.openingDay != null)
        .sort((a, b) => b.openingDay - a.openingDay)
        .slice(0, 5),
    [releasedMovies]
  );

  const topMovie = openingLeaders[0];

  const highestOpening = topMovie?.openingDay ?? 1;

  /* =========================================
     RECORD CARDS
  ========================================= */

  const recordCards = [
    {
      label: "HIGHEST INDIA NET",
      value: formatCr(records.indiaLeader?.indiaNet),
      movie: records.indiaLeader?.title ?? "—",
      year: records.indiaLeader?.year,
      icon: IndianRupee,
      accent: "blue",
      description: "Domestic box office",
    },
    {
      label: "HIGHEST WORLDWIDE",
      value: formatCr(records.worldwideLeader?.worldwideGross),
      movie: records.worldwideLeader?.title ?? "—",
      year: records.worldwideLeader?.year,
      icon: Globe2,
      accent: "purple",
      description: "Global collection",
    },
    {
      label: "BIGGEST OPENING DAY",
      value: formatCr(records.openingLeader?.openingDay),
      movie: records.openingLeader?.title ?? "—",
      year: records.openingLeader?.year,
      icon: TrendingUp,
      accent: "orange",
      description: "First day India Net",
    },
    {
      label: "HIGHEST OVERSEAS",
      value: formatUSD(records.overseasLeader?.overseasUSD),
      movie: records.overseasLeader?.title ?? "—",
      year: records.overseasLeader?.year,
      icon: Trophy,
      accent: "green",
      description: "International collection",
    },
  ];

  const otherLeaders = openingLeaders.slice(1);

  return (
    <section className="records-section" id="records">
      <div className="records-container">

        {/* SECTION HEADING */}

        <motion.div
          className="records-heading"
          {...animation()}
        >
          <span className="records-eyebrow">
            THE NUMBERS THAT MADE HISTORY
          </span>

          <h2>
            Records & <span>Milestones</span>
          </h2>

          <p>
            A celebration of extraordinary box-office
            achievements across Shah Rukh Khan's legendary
            cinematic journey.
          </p>

          <div className="records-heading-stats">
            <div>
              <span className="records-heading-stat-icon">
                <Trophy size={15} />
              </span>
              <strong>BOX OFFICE</strong>
            </div>

            <span className="records-heading-divider" />

            <div>
              <span className="records-heading-stat-icon">
                <Sparkles size={15} />
              </span>
              <strong>LEGACY</strong>
            </div>
          </div>
        </motion.div>

        {/* =====================================
            RECORD CARDS
        ===================================== */}

        <div className="records-grid">
          {recordCards.map((record, index) => {
            const Icon = record.icon;

            return (
              <motion.article
                className={`record-card record-${record.accent}`}
                key={record.label}
                {...animation(index * 0.07)}
              >
                <div className="record-card-glow" />

                <div className="record-card-top">
                  <span>{record.label}</span>

                  <div className="record-icon">
                    <Icon size={20} strokeWidth={2} />
                  </div>
                </div>

                <span className="record-description">
                  {record.description}
                </span>

                <h3>{record.value}</h3>

                <div className="record-card-bottom">
                  <Trophy size={14} />

                  <span>{record.movie}</span>

                  {record.year && (
                    <span className="record-year">
                      {record.year}
                    </span>
                  )}
                </div>

                <div className="record-card-shine" />
              </motion.article>
            );
          })}
        </div>

        {/* =====================================
            OPENING DAY PANEL
        ===================================== */}

        <motion.div
          className="opening-records"
          {...animation(0.12)}
        >
          <div className="opening-records-header">
            <div>
              <span className="opening-records-eyebrow">
                BOX OFFICE POWER
              </span>

              <h3>Top Opening Day Records</h3>

              <p>
                The biggest first-day India Net collections
                in the archive.
              </p>
            </div>

            <div className="opening-trophy">
              <Trophy size={23} />
            </div>
          </div>

          {/* #1 FEATURE */}

          {topMovie && (
            <motion.div
              className="opening-feature"
              {...animation(0.15)}
            >
              {/* POSTER */}

              <div className="opening-feature-poster">
                <PosterImage
                  title={topMovie.title}
                  poster={getPoster(topMovie.title)}
                  className="opening-feature-poster-image"
                />

                <div className="opening-feature-image-overlay" />

                <div className="opening-feature-rank">
                  <Crown size={15} />
                  <span>NO. 1 OPENING</span>
                </div>

                <div className="opening-feature-poster-content">
                  <span className="opening-feature-year">
                    {topMovie.year}
                  </span>

                  <h4>{topMovie.title}</h4>

                  <div className="opening-feature-collection">
                    <span>OPENING DAY INDIA NET</span>

                    <strong>
                      {formatCr(topMovie.openingDay)}
                    </strong>
                  </div>
                </div>
              </div>

              {/* DETAILS */}

              <div className="opening-feature-details">
                <div className="opening-feature-badge">
                  <Crown size={14} />
                  <span>THE BIGGEST OPENING</span>
                </div>

                <span className="opening-feature-label">
                  HIGHEST FIRST DAY COLLECTION
                </span>

                <h4>{topMovie.title}</h4>

                <p className="opening-feature-description">
                  The biggest opening day in Shah Rukh Khan's
                  box-office archive.
                </p>

                <div className="opening-feature-amount">
                  {formatCr(topMovie.openingDay)}
                </div>

                <div className="opening-feature-meta">
                  <span>{topMovie.year}</span>
                  <span className="opening-feature-dot" />
                  <span>India Net</span>
                </div>

                {/* BAR */}

                <div className="opening-feature-progress">
                  <div className="opening-feature-progress-top">
                    <span>Opening day benchmark</span>
                    <strong>100%</strong>
                  </div>

                  <div className="opening-feature-progress-track">
                    <motion.div
                      className="opening-feature-progress-fill"
                      initial={
                        reduceMotion
                          ? false
                          : { width: "0%" }
                      }
                      whileInView={{ width: "100%" }}
                      viewport={{ once: true }}
                      transition={{
                        duration: reduceMotion ? 0 : 1.1,
                        delay: 0.25,
                        ease: "easeOut",
                      }}
                    />
                  </div>
                </div>

                <div className="opening-feature-bottom">
                  <div className="opening-feature-mini-icon">
                    <Star size={15} />
                  </div>

                  <span>
                    #1 ranked movie in opening day collections
                  </span>

                  <ArrowUpRight size={16} />
                </div>
              </div>
            </motion.div>
          )}

          {/* =====================================
              LEADERBOARD
          ===================================== */}

          <div className="opening-leaderboard-heading">
            <div>
              <span>RANKINGS</span>
              <h4>Top 5 Performers</h4>
            </div>

            <span className="opening-leaderboard-unit">
              INDIA NET
            </span>
          </div>

          <div className="opening-leaderboard">
            {otherLeaders.map((movie, index) => {
              const rank = index + 2;

              const percentage =
                (movie.openingDay / highestOpening) * 100;

              const poster = getPoster(movie.title);

              return (
                <motion.div
                  className={`opening-row opening-row-rank-${rank}`}
                  key={movie.id ?? movie.title}
                  {...animation(index * 0.07)}
                >
                  {/* RANK */}

                  <div className="opening-rank">
                    {rank === 2 ? (
                      <Medal size={18} />
                    ) : (
                      <span>
                        {String(rank).padStart(2, "0")}
                      </span>
                    )}
                  </div>

                  {/* POSTER */}

                  <PosterImage
                    title={movie.title}
                    poster={poster}
                    className="opening-row-poster"
                  />

                  {/* INFO */}

                  <div className="opening-movie">
                    <div className="opening-movie-info">
                      <strong>{movie.title}</strong>
                      <span>{movie.year}</span>
                    </div>

                    <div
                      className="opening-progress-track"
                      role="progressbar"
                      aria-label={`${movie.title} opening day compared with number one`}
                      aria-valuenow={Math.round(percentage)}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <motion.div
                        className="opening-progress-fill"
                        initial={
                          reduceMotion
                            ? false
                            : { width: "0%" }
                        }
                        whileInView={{
                          width: `${percentage}%`,
                        }}
                        viewport={{ once: true }}
                        transition={{
                          duration: reduceMotion ? 0 : 0.9,
                          delay: 0.1 + index * 0.08,
                          ease: "easeOut",
                        }}
                      />
                    </div>
                  </div>

                  {/* AMOUNT */}

                  <div className="opening-amount">
                    {formatCr(movie.openingDay)}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* FOOTER */}

          <div className="opening-records-footer">
            <Medal size={16} />

            <span>
              Rankings reflect the opening-day figures
              available in this archive.
            </span>
          </div>
        </motion.div>

        {/* DISCLAIMER */}

        <p className="records-disclaimer">
          All figures are based on the data currently available
          in this archive. Collections are not independently
          verified here.
        </p>
      </div>
    </section>
  );
}

export default Records;
