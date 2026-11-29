
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Crown, Menu, X, ArrowUpRight } from "lucide-react";
import "../styles/Navbar.css";

const navLinks = [
  { name: "HOME", href: "#home" },
  { name: "MOVIES", href: "#movies" },
  { name: "GALLERY", href: "#gallery" },
  { name: "AWARDS", href: "#awards" },
  { name: "BOX OFFICE", href: "#box-office" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      className="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
    >
      <div className="navbar-container">

        {/* LOGO */}
        <a href="#home" className="navbar-logo">
          <Crown size={25} strokeWidth={1.5} />
          <div>
            <h2>SRK <span>UNIVERSE</span></h2>
            <small>THE WORLD OF THE KING</small>
          </div>
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className="desktop-nav">
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              className="nav-link"
            >
              {link.name}
              {index === 0 && <span className="nav-active-line" />}
            </a>
          ))}
        </nav>

        {/* KING BUTTON */}
        <a href="#king" className="king-button">
          THE KING <ArrowUpRight size={15} />
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ x: -15, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.07 }}
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </motion.a>
            ))}

            <a
              href="#king"
              className="mobile-king-link"
              onClick={() => setMenuOpen(false)}
            >
              EXPLORE THE KING <ArrowUpRight size={16} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
