
import { motion } from "framer-motion";
import {
  Film,
  IndianRupee,
  Globe2,
  Trophy,
  TrendingUp,
} from "lucide-react";

import movies from "../data/movies";
import "./Dashboard.css";

const formatCr = (value) =>
  `₹${value.toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })} Cr`;

function Dashboard() {
  // Exclude unreleased movies
  const releasedMovies = movies.filter(
    (movie) => movie.verdict !== "Unreleased"
  );

  // Calculate India Net
  const totalIndiaNet = releasedMovies.reduce(
    (total, movie) => total + (movie.indiaNet ?? 0),
    0
  );

  // Calculate reported Worldwide Gross
  const totalWorldwide = releasedMovies.reduce(
    (total, movie) => total + (movie.worldwideGross ?? 0),
    0
  );

  // Count films with Blockbuster verdicts
  const blockbusterCount = releasedMovies.filter(
    (movie) => movie.verdict.includes("Blockbuster")
  ).length;

  // Find highest opening day
  const highestOpener = releasedMovies.reduce(
    (highest, movie) =>
      movie.openingDay !== null &&
      movie.openingDay > (highest?.openingDay ?? 0)
        ? movie
        : highest,
    null
  );

  // Check for incomplete or lower-bound figures
  const hasLowerBound = releasedMovies.some(
    (movie) => movie.worldwideIsLowerBound
  );

  const hasMissingWorldwide = releasedMovies.some(
    (movie) => movie.worldwideGross === null
  );

  const stats = [
    {
      label: "TOTAL FILMS",
      value: releasedMovies.length.toString(),
      description: "Released movies in archive",
      icon: Film,
    },
    {
      label: "INDIA NET",
      value: formatCr(totalIndiaNet),
      description: "Reported domestic collections",
      icon: IndianRupee,
    },
    {
      label: "WORLDWIDE GROSS",
      value: formatCr(totalWorldwide),
      description: "Reported worldwide collections",
      icon: Globe2,
    },
    {
      label: "HIGHEST OPENER",
      value: highestOpener
        ? formatCr(highestOpener.openingDay)
        : "—",
      description: highestOpener
        ? `${highestOpener.title} · Opening day`
        : "No data available",
      icon: TrendingUp,
    },
    {
      label: "BLOCKBUSTERS",
      value: blockbusterCount.toString(),
      description: "Blockbuster verdicts",
      icon: Trophy,
    },
  ];

  return (
    <section className="dashboard" id="box-office">
      <div className="dashboard-container">

        <motion.div
          className="dashboard-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="dashboard-eyebrow">
            THE NUMBERS BEHIND THE LEGACY
          </span>

          <h2>
            Box Office <span>At A Glance</span>
          </h2>

          <p>
            A snapshot of Shah Rukh Khan's cinematic journey
            and worldwide box office performance.
          </p>
        </motion.div>

        <div className="dashboard-grid">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.article
                className="dashboard-card"
                key={stat.label}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
              >
                <div className="dashboard-card-top">
                  <span className="dashboard-card-label">
                    {stat.label}
                  </span>

                  <div className="dashboard-icon">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>
                </div>

                <h3 className="dashboard-value">
                  {stat.value}
                </h3>

                <p className="dashboard-description">
                  {stat.description}
                </p>

                <div className="dashboard-card-line" />
              </motion.article>
            );
          })}
        </div>

        <p className="dashboard-note">
          India Net and Worldwide Gross are calculated from
          available archive figures only.
          {hasMissingWorldwide &&
            " Some worldwide figures are unavailable."}
          {hasLowerBound &&
            " Some worldwide figures are lower-bound estimates."}
          {" "}All collection figures are in ₹ crore.
        </p>

      </div>
    </section>
  );
}

export default Dashboard;
