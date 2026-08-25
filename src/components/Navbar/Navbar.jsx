import { useState, useEffect } from "react";
import "./Navbar.css";

function Navbar() {
  // Dark / Light theme state
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  // Save theme in localStorage
  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Mobile menu state
  const [menuOpen, setMenuOpen] = useState(false);

  // Toggle dark/light theme
  function toggleTheme() {
    const newTheme =
      theme === "light" ? "dark" : "light";

    setTheme(newTheme);

    // Apply theme to entire page
    document.body.setAttribute("data-theme", newTheme);
  }

  // Set saved theme when page loads
  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <header className="site-header">
      <nav className="navbar">
        <div className="logo">VJ</div>

        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          <li>
            <a
              href="#about"
              onClick={() => setMenuOpen(false)}
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#skills"
              onClick={() => setMenuOpen(false)}
            >
              Skills
            </a>
          </li>

          <li>
            <a
              href="#projects"
              onClick={() => setMenuOpen(false)}
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </a>
          </li>
        </ul>

        <div className="nav-buttons">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            ≡
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;