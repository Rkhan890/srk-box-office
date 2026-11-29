
import { motion } from "framer-motion";
import { ArrowRight, Play, Crown } from "lucide-react";
import "../styles/Hero.css";

import srkHero from "../assets/srk-hero.jpg";

export default function Hero() {
  return (
    <section className="hero-section" id="home">

      {/* BACKGROUND IMAGE */}
      <div
        className="hero-background"
        style={{ backgroundImage: `url(${srkHero})` }}
      />

      <div className="hero-overlay" />

      {/* HERO CONTENT */}
      <div className="hero-container">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >

          <div className="hero-label">
            <Crown size={16} />
            <span>THE LEGACY OF A LEGEND</span>
          </div>

          <p className="hero-pretitle">
            ONE MAN. MILLIONS OF HEARTS.
          </p>

          <h1>
            THE <span>KING</span>
            <br />
            OF BOLLYWOOD
          </h1>

          <div className="hero-line" />

          <p className="hero-description">
            Explore the extraordinary journey of Shah Rukh Khan.
            From unforgettable performances to global records,
            discover the legacy that continues to inspire millions.
          </p>

          <div className="hero-buttons">
            <a href="#movies" className="hero-primary-btn">
              EXPLORE MOVIES
              <ArrowRight size={18} />
            </a>

            <a href="#gallery" className="hero-secondary-btn">
              <Play size={16} />
              VIEW GALLERY
            </a>
          </div>

          <div className="hero-credit">
            AN UNOFFICIAL FAN EXPERIENCE · CREATED BY RAYAN KHAN
          </div>

        </motion.div>

        {/* RIGHT SIDE DECORATION */}
        <motion.div
          className="hero-side-text"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <span>SRK</span>
          <span className="hero-side-divider" />
          <span>THE LEGACY LIVES ON</span>
        </motion.div>

      </div>

      <div className="hero-bottom">
        <span>SCROLL TO EXPLORE</span>
        <div className="scroll-line" />
      </div>

    </section>
  );
}
