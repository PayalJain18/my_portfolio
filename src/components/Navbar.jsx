import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { useTheme } from "./context/ThemeContext";
import "../styles/Navbar.css";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="navbar">
      <a href="/" className="logo">Payal Jain</a>

      {/* Desktop Links */}
      <ul className="nav-links">
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>

        {/* Theme Toggle Button */}
        <li>
          <button onClick={toggleTheme} className="theme-toggle-btn">
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </li>
      </ul>

      {/* Hamburger Menu Icon */}
      <button className="mobile-menu-icon" onClick={toggleMenu}>
        {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <ul className="nav-links-mobile">
          <li><a href="#about" onClick={toggleMenu}>About</a></li>
          <li><a href="#skills" onClick={toggleMenu}>Skills</a></li>
          <li><a href="#projects" onClick={toggleMenu}>Projects</a></li>
          <li><a href="#contact" onClick={toggleMenu}>Contact</a></li>
          <li>
            <button onClick={() => {
              toggleTheme();
              toggleMenu();
            }} className="theme-toggle-btn">
              {theme === "light" ? "🌙" : "☀️"}
            </button>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
