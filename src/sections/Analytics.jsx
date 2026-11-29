
import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Cell,
} from "recharts";

import {
  TrendingUp,
  Globe2,
  IndianRupee,
  Trophy,
  Crown,
  ChartNoAxesCombined,
  Film,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import movies from "../data/movies";
import "./Analytics.css";

/* =========================================
   FORMATTERS
========================================= */

const formatCr = (value) =>
  `₹${Number(value).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })} Cr`;

const formatAxis = (value) => {
  if (value >= 1000) {
    return `₹${(value / 1000).toFixed(
      value >= 10000 ? 0 : 1
    )}K`;
  }

  return `₹${value}`;
};

const formatCompact = (value) =>
  Number(value).toLocaleString("en-IN", {
    maximumFractionDigits: 1,
  });

/* =========================================
   CUSTOM TOOLTIP
========================================= */

function BoxOfficeTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="box-office-tooltip">
      <div className="box-office-tooltip-title">
        <Film size={14} />
        <strong>{label}</strong>
      </div>

      {payload.map((item) => (
        <div className="box-office-tooltip-row" key={item.dataKey}>
          <span>
            <i
              className="box-office-tooltip-dot"
              style={{ background: item.color }}
            />

            {item.dataKey === "indiaNet"
              ? "India Net"
              : "Worldwide"}
          </span>

          <strong>{formatCr(item.value)}</strong>
        </div>
      ))}
    </div>
  );
}

function WorldwideTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="box-office-tooltip">
      <div className="box-office-tooltip-title">
        <Trophy size={14} />
        <strong>{label}</strong>
      </div>

      <div className="box-office-tooltip-row">
        <span>
          <i className="box-office-tooltip-dot worldwide-dot" />
          Worldwide Gross
        </span>

        <strong>{formatCr(payload[0].value)}</strong>
      </div>
    </div>
  );
}

/* =========================================
   ANALYTICS
========================================= */

function Analytics() {
  const reduceMotion = useReducedMotion();

  const releasedMovies = useMemo(
    () =>
      movies.filter(
        (movie) => movie.verdict !== "Unreleased"
      ),
    []
  );

  /* =========================================
     MOVIE COMPARISON
  ========================================= */

  const chartData = useMemo(() => {
    return releasedMovies
      .filter(
        (movie) =>
          movie.indiaNet != null ||
          movie.worldwideGross != null
      )
      .sort(
        (a, b) =>
          a.year - b.year ||
          (a.title || "").localeCompare(b.title || "")
      )
      .map((movie) => ({
        name: movie.title,
        year: movie.year,
        indiaNet: movie.indiaNet ?? 0,
        worldwide: movie.worldwideGross ?? 0,
      }));
  }, [releasedMovies]);

  /* =========================================
     TOP 10 WORLDWIDE
  ========================================= */

  const topWorldwide = useMemo(
    () =>
      [...releasedMovies]
        .filter((movie) => movie.worldwideGross != null)
        .sort(
          (a, b) =>
            b.worldwideGross - a.worldwideGross
        )
        .slice(0, 10)
        .map((movie, index) => ({
          name: movie.title,
          year: movie.year,
          worldwide: movie.worldwideGross,
          rank: index + 1,
        })),
    [releasedMovies]
  );

  /* =========================================
     STATS
  ========================================= */

  const totalWorldwide = releasedMovies.reduce(
    (total, movie) =>
      total + (movie.worldwideGross ?? 0),
    0
  );

  const totalIndia = releasedMovies.reduce(
    (total, movie) => total + (movie.indiaNet ?? 0),
    0
  );

  const highestWorldwide = releasedMovies.reduce(
    (highest, movie) =>
      movie.worldwideGross != null &&
      movie.worldwideGross >
        (highest?.worldwideGross ?? 0)
        ? movie
        : highest,
    null
  );

  const trackedWorldwide = releasedMovies.filter(
    (movie) => movie.worldwideGross != null
  ).length;

  const trackedIndia = releasedMovies.filter(
    (movie) => movie.indiaNet != null
  ).length;

  const stats = [
    {
      label: "TOTAL WORLDWIDE",
      value: formatCr(totalWorldwide),
      description: "Combined global gross",
      icon: Globe2,
      accent: "blue",
    },
    {
      label: "HIGHEST WORLDWIDE",
      value: highestWorldwide
        ? formatCr(highestWorldwide.worldwideGross)
        : "—",
      description: highestWorldwide?.title ?? "No data",
      icon: Trophy,
      accent: "gold",
    },
    {
      label: "INDIA NET TRACKED",
      value: `${trackedIndia}/${releasedMovies.length}`,
      description: "Movies with available data",
      icon: IndianRupee,
      accent: "green",
    },
    {
      label: "MOVIES ANALYSED",
      value: releasedMovies.length.toString(),
      description: "Released films in archive",
      icon: Film,
      accent: "purple",
    },
  ];

  /* =========================================
     ANIMATION
  ========================================= */

  const reveal = (delay = 0) => ({
    initial: reduceMotion
      ? false
      : { opacity: 0, y: 24 },
    whileInView: reduceMotion
      ? undefined
      : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: {
      duration: reduceMotion ? 0 : 0.55,
      delay: reduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  /* Dynamic chart width for readable movie labels */

  const comparisonChartWidth = Math.max(
    900,
    chartData.length * 62
  );

  return (
    <section className="analytics" id="analytics">
      <div className="analytics-container">

        {/* =====================================
            HEADER
        ===================================== */}

        <motion.div
          className="analytics-heading"
          {...reveal()}
        >
          <span className="analytics-eyebrow">
            <ChartNoAxesCombined size={13} />
            BOX OFFICE INTELLIGENCE
          </span>

          <h2>
            Box Office <span>Analytics</span>
          </h2>

          <p>
            A cinematic breakdown of collections, global
            performance and the biggest milestones in
            Shah Rukh Khan's box-office history.
          </p>

          <div className="analytics-heading-bottom">
            <div className="analytics-live-indicator">
              <span />
              ARCHIVE DATA
            </div>

            <div className="analytics-heading-divider" />

            <span className="analytics-heading-tag">
              PERFORMANCE REPORT
            </span>
          </div>
        </motion.div>

        {/* =====================================
            KPI CARDS
        ===================================== */}

        <div className="analytics-stats">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.article
                className={`analytics-stat-card analytics-stat-${stat.accent}`}
                key={stat.label}
                {...reveal(index * 0.07)}
              >
                <div className="analytics-stat-top">
                  <div className="analytics-stat-icon">
                    <Icon size={19} />
                  </div>

                  <span className="analytics-stat-number">
                    0{index + 1}
                  </span>
                </div>

                <span className="analytics-stat-label">
                  {stat.label}
                </span>

                <strong className="analytics-stat-value">
                  {stat.value}
                </strong>

                <div className="analytics-stat-bottom">
                  <span>{stat.description}</span>

                  <ArrowUpRight size={14} />
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* =====================================
            COLLECTION SNAPSHOT
        ===================================== */}

        <motion.div
          className="analytics-summary-strip"
          {...reveal(0.1)}
        >
          <div className="analytics-summary-item">
            <div className="analytics-summary-icon india-icon">
              <IndianRupee size={17} />
            </div>

            <div>
              <span>COMBINED INDIA NET</span>
              <strong>{formatCr(totalIndia)}</strong>
            </div>
          </div>

          <div className="analytics-summary-separator" />

          <div className="analytics-summary-item">
            <div className="analytics-summary-icon global-icon">
              <Globe2 size={17} />
            </div>

            <div>
              <span>GLOBAL COLLECTIONS TRACKED</span>
              <strong>{trackedWorldwide} Films</strong>
            </div>
          </div>

          <div className="analytics-summary-separator" />

          <div className="analytics-summary-item">
            <div className="analytics-summary-icon trophy-icon">
              <Crown size={17} />
            </div>

            <div>
              <span>GLOBAL BOX OFFICE LEADER</span>
              <strong>
                {highestWorldwide?.title ?? "—"}
              </strong>
            </div>
          </div>
        </motion.div>

        {/* =====================================
            MOVIE-WISE COMPARISON
        ===================================== */}

        <motion.div
          className="analytics-chart-card"
          {...reveal(0.12)}
        >
          <div className="analytics-chart-heading">
            <div className="analytics-chart-title-group">
              <span className="analytics-chart-kicker">
                <TrendingUp size={14} />
                COLLECTION TRACKER
              </span>

              <h3>India Net vs Worldwide</h3>

              <p>
                Movie-by-movie box-office comparison
              </p>
            </div>

            <div className="analytics-chart-badge">
              <span className="analytics-chart-badge-dot" />
              ALL RELEASES
            </div>
          </div>

          <div className="analytics-chart-legend">
            <div>
              <span className="legend-square legend-india" />
              <span>India Net</span>
            </div>

            <div>
              <span className="legend-square legend-worldwide" />
              <span>Worldwide Gross</span>
            </div>

            <span className="analytics-chart-unit">
              ₹ CRORE
            </span>
          </div>

          <div className="analytics-chart-scroll">
            <div
              className="analytics-comparison-inner"
              style={{
                width: `${comparisonChartWidth}px`,
              }}
            >
              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <BarChart
                  data={chartData}
                  margin={{
                    top: 15,
                    right: 24,
                    left: 12,
                    bottom: 90,
                  }}
                  barGap={4}
                  barCategoryGap="25%"
                >
                  <CartesianGrid
                    strokeDasharray="3 6"
                    vertical={false}
                    stroke="#e8eef8"
                  />

                  <XAxis
                    dataKey="name"
                    interval={0}
                    angle={-45}
                    textAnchor="end"
                    height={90}
                    tick={{
                      fill: "#64748b",
                      fontSize: 10,
                    }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <YAxis
                    tickFormatter={formatAxis}
                    width={62}
                    tick={{
                      fill: "#94a3b8",
                      fontSize: 10,
                    }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <Tooltip
                    content={<BoxOfficeTooltip />}
                    cursor={{
                      fill: "rgba(219,234,254,0.35)",
                    }}
                  />

                  <Bar
                    dataKey="indiaNet"
                    name="India Net"
                    fill="#60a5fa"
                    radius={[5, 5, 0, 0]}
                    maxBarSize={22}
                    animationDuration={
                      reduceMotion ? 0 : 1200
                    }
                  />

                  <Bar
                    dataKey="worldwide"
                    name="Worldwide"
                    fill="#1d4ed8"
                    radius={[5, 5, 0, 0]}
                    maxBarSize={22}
                    animationDuration={
                      reduceMotion ? 0 : 1400
                    }
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="analytics-chart-scroll-hint">
            <ArrowUpRight size={13} />
            Swipe horizontally to explore every movie
          </div>
        </motion.div>

        {/* =====================================
            TOP 10 WORLDWIDE
        ===================================== */}

        <motion.div
          className="analytics-chart-card analytics-top-card"
          {...reveal(0.18)}
        >
          <div className="analytics-chart-heading">
            <div className="analytics-chart-title-group">
              <span className="analytics-chart-kicker">
                <Trophy size={14} />
                GLOBAL CHAMPIONS
              </span>

              <h3>Top 10 Worldwide Grossers</h3>

              <p>
                Ranked by worldwide box-office collection
              </p>
            </div>

            <div className="analytics-chart-badge gold-chart-badge">
              <Sparkles size={12} />
              TOP 10
            </div>
          </div>

          <div className="analytics-top-chart">
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <BarChart
                data={topWorldwide}
                layout="vertical"
                margin={{
                  top: 5,
                  right: 40,
                  left: 5,
                  bottom: 5,
                }}
                barCategoryGap="24%"
              >
                <CartesianGrid
                  strokeDasharray="3 6"
                  horizontal={false}
                  stroke="#e8eef8"
                />

                <XAxis
                  type="number"
                  tickFormatter={formatAxis}
                  tick={{
                    fill: "#94a3b8",
                    fontSize: 10,
                  }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  type="category"
                  dataKey="name"
                  width={100}
                  tick={{
                    fill: "#334155",
                    fontSize: 11,
                    fontWeight: 600,
                  }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  content={<WorldwideTooltip />}
                  cursor={{
                    fill: "rgba(219,234,254,0.28)",
                  }}
                />

                <Bar
                  dataKey="worldwide"
                  name="Worldwide Gross"
                  radius={[0, 7, 7, 0]}
                  maxBarSize={25}
                  animationDuration={
                    reduceMotion ? 0 : 1300
                  }
                >
                  {topWorldwide.map((movie, index) => (
                    <Cell
                      key={movie.name}
                      fill={
                        index === 0
                          ? "#d4a017"
                          : index === 1
                          ? "#94a3b8"
                          : index === 2
                          ? "#c08457"
                          : index < 5
                          ? "#2563eb"
                          : "#93c5fd"
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* TOP 10 CHAMPION CARDS */}

          <div className="analytics-top-ten-list">
            {topWorldwide.slice(0, 3).map((movie, index) => (
              <div
                className={`analytics-top-ten-item analytics-top-ten-${index + 1}`}
                key={movie.name}
              >
                <span className="analytics-top-ten-rank">
                  {index === 0 ? (
                    <Crown size={15} />
                  ) : (
                    `0${index + 1}`
                  )}
                </span>

                <div className="analytics-top-ten-info">
                  <strong>{movie.name}</strong>
                  <span>{movie.year}</span>
                </div>

                <strong className="analytics-top-ten-value">
                  {formatCr(movie.worldwide)}
                </strong>
              </div>
            ))}
          </div>
        </motion.div>

        {/* =====================================
            FOOTNOTE
        ===================================== */}

        <div className="analytics-note">
          <div className="analytics-note-icon">
            <Sparkles size={15} />
          </div>

          <p>
            Collection figures are based on available archive
            data. Missing figures are excluded. Worldwide values
            marked as lower-bound estimates are displayed as
            supplied in the archive. All collections are in
            Indian ₹ crore.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Analytics;
