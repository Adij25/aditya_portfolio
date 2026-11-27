import { useEffect, useState } from "react";
import portfolioData from "../data/portfolioData";
import "./Navbar.css";

const DESKTOP_QUERY = "(min-width: 769px)";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  // Lock page scroll while the full-screen menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close with Escape, and whenever the viewport grows to desktop size
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    const media = window.matchMedia(DESKTOP_QUERY);
    const onChange = (event) => {
      if (event.matches) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    media.addEventListener("change", onChange);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      media.removeEventListener("change", onChange);
    };
  }, []);

  return (
    <>
      <nav className="navbar" aria-label="Primary">
        <div className="nav-container">

          {/* Logo */}
          <a href="#home" className="nav-logo" onClick={closeMenu}>
            AJ<span>.</span>
          </a>

          {/* Desktop Navigation */}
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>

          {/* Resume */}
          <a
            href={portfolioData.personal.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-resume"
          >
            Resume <span>↗</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            className={`menu-toggle ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            type="button"
          >
            <span></span>
            <span></span>
          </button>

        </div>
      </nav>

      {/* Mobile Navigation */}
      <div
        id="mobile-menu"
        className={`mobile-menu ${menuOpen ? "open" : ""}`}
      >
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#skills" onClick={closeMenu}>Skills</a>
        <a href="#experience" onClick={closeMenu}>Experience</a>
        <a href="#projects" onClick={closeMenu}>Projects</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>

        <a
          href={portfolioData.personal.resume}
          target="_blank"
          rel="noopener noreferrer"
          onClick={closeMenu}
        >
          Resume ↗
        </a>
      </div>
    </>
  );
}

export default Navbar;
