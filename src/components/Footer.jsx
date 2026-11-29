
import { motion } from "framer-motion";
import {
  Crown,
  ArrowUpRight,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import { FaInstagram, FaXTwitter } from "react-icons/fa6";

import "./Footer.css";

const navigation = [
  { label: "Overview", href: "#overview" },
  { label: "Filmography", href: "#filmography" },
  { label: "Box Office", href: "#box-office" },
  { label: "Analytics", href: "#analytics" },
  { label: "Records", href: "#records" },
  { label: "Upcoming", href: "#upcoming" },
  { label: "Awards", href: "#awards" },
];

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/iamsrk/",
    icon: FaInstagram,
  },
  {
    label: "X",
    href: "https://x.com/iamsrk",
    icon: FaXTwitter,
  },
];

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-glow footer-glow-one" />
      <div className="footer-glow footer-glow-two" />

      <div className="footer-container">

        {/* CINEMATIC ENDING */}
        <motion.div
          className="footer-tribute"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="footer-tribute-content">

            <span className="footer-eyebrow">
              <Sparkles size={13} />
              A JOURNEY BEYOND CINEMA
            </span>

            <h2>
              THE KING.
              <br />
              <span>THE LEGACY.</span>
            </h2>

            <p>
              One man. Countless emotions.
              A legacy that lives beyond the screen.
            </p>

            <a href="#overview" className="footer-explore">
              EXPLORE THE JOURNEY
              <ArrowRight size={16} />
            </a>

          </div>

          {/* SMALL SRK IMAGE */}
          <div className="footer-portrait">
            <div className="footer-portrait-glow" />

            <img
              src="/images/srk-footer.png"
              alt="Shah Rukh Khan cinematic portrait"
              loading="lazy"
              decoding="async"
            />

            <div className="footer-portrait-overlay" />

            <div className="footer-portrait-caption">
              <span>THE ONE & ONLY</span>
              <strong>SHAH RUKH KHAN</strong>
            </div>

            <div className="footer-portrait-crown">
              <Crown size={17} />
            </div>
          </div>
        </motion.div>

        {/* DIVIDER */}
        <div className="footer-divider">
          <span />
          <Crown size={15} />
          <span />
        </div>

        {/* MAIN FOOTER */}
        <motion.div
          className="footer-main"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          {/* BRAND */}
          <div className="footer-brand">

            <a href="#overview" className="footer-logo">
              <span className="footer-logo-icon">
                <Crown size={20} />
              </span>

              <span className="footer-logo-text">
                SRK <strong>ARCHIVE</strong>
              </span>
            </a>

            <p>
              Celebrating the cinematic journey,
              timeless performances, box-office records
              and extraordinary legacy of Shah Rukh Khan.
            </p>

            <span className="footer-brand-note">
              A FAN-MADE CINEMATIC ARCHIVE
            </span>
          </div>

          {/* NAVIGATION */}
          <div className="footer-links">

            <h4>DISCOVER</h4>

            {navigation.map((item) => (
              <a href={item.href} key={item.label}>
                <span>{item.label}</span>
                <ArrowUpRight size={14} />
              </a>
            ))}
          </div>

          {/* SOCIAL */}
          <div className="footer-social">

            <h4>FOLLOW THE KING</h4>

            <p>
              Follow Shah Rukh Khan for the latest
              updates, moments and magic.
            </p>

            <div className="footer-social-icons">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Shah Rukh Khan official ${label}`}
                  title={label}
                >
                  <Icon />
                  <span>{label}</span>
                  <ArrowUpRight className="social-arrow" size={13} />
                </a>
              ))}
            </div>

            <div className="footer-social-note">
              <span className="footer-live-dot" />
              OFFICIAL SOCIAL LINKS
            </div>
          </div>
        </motion.div>

        {/* BOTTOM */}
        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} SRK Box Office Archive.
            <span> Made with love for the King. </span>
          </p>

          <a href="#overview" className="footer-back-top">
            BACK TO TOP
            <span>↑</span>
          </a>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
