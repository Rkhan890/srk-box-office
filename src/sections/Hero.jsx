import { motion } from "framer-motion";
import srkHero from "../assets/hero/srk-hero.png";
import "./Hero.css";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const revealVariants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const stats = [
  {
    number: "30+",
    label: "YEARS IN CINEMA",
  },
  {
    number: "100+",
    label: "FILM CREDITS",
  },
  {
    number: "GLOBAL",
    label: "CULTURAL ICON",
  },
];

function Hero() {
  return (
    <section className="hero" id="overview">
      {/* =================================
          BACKGROUND ATMOSPHERE
      ================================= */}

      <div className="hero-background">
        <div className="hero-bg-glow" />
        <div className="hero-bg-glow hero-bg-glow-secondary" />

        <div className="hero-grid" />

        <div className="hero-orbit hero-orbit-one" />
        <div className="hero-orbit hero-orbit-two" />

        <div className="hero-noise" />
      </div>

      {/* =================================
          MAIN CONTAINER
      ================================= */}

      <div className="hero-container">
        {/* =================================
            LEFT — CONTENT
        ================================= */}

        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Eyebrow */}

          <motion.div
            className="hero-eyebrow"
            variants={revealVariants}
          >
            <span className="hero-eyebrow-dot" />

            <span>THE LEGACY OF INDIAN CINEMA</span>

            <span className="hero-eyebrow-line" />
          </motion.div>

          {/* Title */}

          <motion.div
            className="hero-heading-wrap"
            variants={revealVariants}
          >
            <span className="hero-heading-overline">
              A LEGACY THAT DEFINES GENERATIONS
            </span>

            <h1 className="hero-title">
              <span className="hero-title-white">
                SHAH RUKH
              </span>

              <span className="hero-title-blue">
                KHAN
                <span className="hero-title-period">.</span>
              </span>
            </h1>

            <div className="hero-title-decoration">
              <span className="hero-title-decoration-line" />

              <span className="hero-title-decoration-text">
                THE KING
              </span>

              <span className="hero-title-decoration-line" />
            </div>
          </motion.div>

          {/* Description */}

          <motion.p
            className="hero-description"
            variants={revealVariants}
          >
            Three decades of unforgettable cinema.
            A journey from the first frame to worldwide
            superstardom. Discover the films, records,
            milestones and the legacy of a phenomenon.
          </motion.p>

          {/* Actions */}

          <motion.div
            className="hero-actions"
            variants={revealVariants}
          >
            <a
              href="#filmography"
              className="hero-btn-primary"
            >
              <span className="hero-btn-text">
                EXPLORE FILMOGRAPHY
              </span>

              <span className="hero-btn-icon">
                ↗
              </span>
            </a>

            <a
              href="#box-office"
              className="hero-btn-secondary"
            >
              <span className="hero-btn-secondary-icon">
                ◈
              </span>

              <span>BOX OFFICE RECORDS</span>
            </a>
          </motion.div>

          {/* Stats */}

          <motion.div
            className="hero-stats"
            variants={revealVariants}
          >
            {stats.map((stat, index) => (
              <div
                className="hero-stat"
                key={stat.label}
              >
                <span className="hero-stat-number">
                  {stat.number}
                </span>

                <span className="hero-stat-label">
                  {stat.label}
                </span>

                {index !== stats.length - 1 && (
                  <span className="hero-stat-divider" />
                )}
              </div>
            ))}
          </motion.div>

          {/* Bottom metadata */}

          <motion.div
            className="hero-content-footer"
            variants={revealVariants}
          >
            <span className="hero-content-footer-dot" />

            <span>
              CELEBRATING THE CINEMATIC JOURNEY
            </span>
          </motion.div>
        </motion.div>

        {/* =================================
            RIGHT — CINEMATIC VISUAL
        ================================= */}

        <motion.div
          className="hero-visual"
          initial={{
            opacity: 0,
            x: 45,
            scale: 0.96,
          }}
          animate={{
            opacity: 1,
            x: 0,
            scale: 1,
          }}
          transition={{
            duration: 1.1,
            delay: 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {/* Visual background */}

          <div className="hero-visual-backdrop" />

          <div className="hero-visual-glow" />

          <div className="hero-visual-glow-inner" />

          {/* Decorative circle */}

          <div className="hero-image-orbit">
            <div className="hero-orbit-dot" />
          </div>

          {/* Image frame */}

          <div className="hero-image-frame">
            <div className="hero-image-frame-top" />

            <div className="hero-image-wrapper">
              <img
                src={srkHero}
                alt="Shah Rukh Khan — The King of Bollywood"
                className="hero-image"
                fetchPriority="high"
              />

              <div className="hero-image-overlay" />

              <div className="hero-image-light" />
            </div>

            {/* Image corner accents */}

            <span className="hero-corner hero-corner-tl" />
            <span className="hero-corner hero-corner-tr" />
            <span className="hero-corner hero-corner-bl" />
            <span className="hero-corner hero-corner-br" />
          </div>

          {/* Floating legacy card */}

          <motion.div
            className="hero-floating-card"
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="floating-card-top">
              <span className="floating-card-indicator" />

              <span className="floating-card-label">
                CINEMATIC LEGACY
              </span>
            </div>

            <div className="floating-card-main">
              <span className="floating-card-title">
                THE KING
              </span>

              <span className="floating-card-crown">
                ♛
              </span>
            </div>

            <div className="floating-card-bottom">
              <span>INDIA</span>

              <span className="floating-card-separator">
                /
              </span>

              <span>THE WORLD</span>
            </div>

            <span className="floating-card-accent" />
          </motion.div>

          {/* Vertical label */}

          <div className="hero-vertical-label">
            <span>SHAH RUKH KHAN</span>
            <span className="hero-vertical-line" />
            <span>LEGEND · 001</span>
          </div>

          {/* Image signature */}

          <div className="hero-image-signature">
            <span className="signature-line" />

            <span>THE ONE & ONLY</span>
          </div>
        </motion.div>
      </div>

      {/* =================================
          SCROLL INDICATOR
      ================================= */}

      <motion.a
        href="#filmography"
        className="hero-scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="hero-scroll-text">
          SCROLL TO DISCOVER
        </span>

        <span className="hero-scroll-track">
          <span className="hero-scroll-progress" />
        </span>

        <span className="hero-scroll-arrow">
          ↓
        </span>
      </motion.a>

      {/* Right-side index */}

      <div className="hero-section-index">
        <span>01</span>
        <span className="hero-section-index-line" />
        <span>OVERVIEW</span>
      </div>
    </section>
  );
}

export default Hero;