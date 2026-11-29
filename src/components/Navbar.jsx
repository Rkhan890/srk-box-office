import { useState } from "react";
import "./Navbar.css";

const navLinks = [
  { label: "Overview", href: "#overview" },
  { label: "Filmography", href: "#filmography" },
  { label: "Box Office", href: "#box-office" },
  { label: "Analytics", href: "#analytics" },
  { label: "Awards", href: "#awards" },
  { label: "Records", href: "#records" },
  { label: "Upcoming", href: "#upcoming" },
  
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* LOGO */}
        <a href="#overview" className="navbar-logo" onClick={closeMenu}>
          <span className="logo-mark">SRK</span>

          <span className="logo-text">
            <span className="logo-title">BOX OFFICE</span>
            <span className="logo-subtitle">ARCHIVE</span>
          </span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className="desktop-nav">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="nav-link"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span />
          <span />
        </button>

      </div>

      {/* MOBILE NAVIGATION */}
      <div
        id="mobile-navigation"
        className={`mobile-nav ${menuOpen ? "open" : ""}`}
        aria-hidden={!menuOpen}
      >
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="mobile-nav-link"
            tabIndex={menuOpen ? 0 : -1}
            onClick={closeMenu}
          >
            {link.label}
          </a>
        ))}
      </div>
    </header>
  );
}

export default Navbar;