import { motion } from "framer-motion";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="overview">
      {/* Background Atmosphere */}
      <div className="hero-bg-glow" />
      <div className="hero-grid" />

      <div className="hero-container">

        {/* LEFT CONTENT */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="hero-eyebrow">
            THE LEGACY OF INDIAN CINEMA
          </span>

          <h1 className="hero-title">
            SHAH RUKH
            <span>KHAN.</span>
          </h1>

          <p className="hero-description">
            From iconic beginnings to global dominance.
            Explore the cinematic journey, box office records
            and legacy of the King of Bollywood.
          </p>

          {/* BUTTONS */}
          <div className="hero-actions">
            <a href="#filmography" className="hero-btn-primary">
              Explore Filmography
              <span>↗</span>
            </a>

            <a href="#box-office" className="hero-btn-secondary">
              Box Office Records
            </a>
          </div>

          {/* QUICK STATS */}
          <div className="hero-stats">

            <div className="hero-stat">
              <span className="hero-stat-number">30+</span>
              <span className="hero-stat-label">YEARS OF CINEMA</span>
            </div>

            <div className="hero-stat-divider" />

            <div className="hero-stat">
              <span className="hero-stat-number">100+</span>
              <span className="hero-stat-label">FILM CREDITS</span>
            </div>

            <div className="hero-stat-divider" />

            <div className="hero-stat">
              <span className="hero-stat-number">GLOBAL</span>
              <span className="hero-stat-label">SUPERSTAR</span>
            </div>

          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="hero-image-glow" />

          <div className="hero-image-wrapper">
            <img
              src="/src/assets/hero/srk-hero.png"
              alt="Shah Rukh Khan cinematic portrait"
              className="hero-image"
            />
          </div>

          {/* FLOATING CARD */}
          <motion.div
            className="hero-floating-card"
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <span className="floating-card-label">
              BOX OFFICE LEGACY
            </span>

            <span className="floating-card-title">
              THE KING
            </span>

            <span className="floating-card-line" />
          </motion.div>
        </motion.div>

      </div>

      {/* BOTTOM SCROLL INDICATOR */}
      <div className="hero-scroll-indicator">
        <span>SCROLL TO EXPLORE</span>
        <div className="scroll-line" />
      </div>

    </section>
  );
}

export default Hero;