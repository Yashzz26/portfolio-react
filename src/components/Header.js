import React, { useContext } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import { ThemeContext } from "../context/ThemeContext";

const Header = () => {
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);
  const nextTheme = isDarkMode ? "light" : "dark";

  return (
    <header className="site-header" id="home">
      <div className="site-nav container">
        <a className="site-wordmark" href="#home" aria-label="Yash Bhadane, home">
          YB<span>.</span>
        </a>

        <nav className="site-nav-links" aria-label="Main navigation">
          <a href="#projects">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <button
          type="button"
          className="theme-switch"
          onClick={toggleTheme}
          aria-label={`Switch to ${nextTheme} theme`}
          aria-pressed={!isDarkMode}
          title={`Switch to ${nextTheme} theme`}>
          <FontAwesomeIcon icon={isDarkMode ? faSun : faMoon} aria-hidden="true" />
          <span>{isDarkMode ? "Light" : "Dark"}</span>
        </button>
      </div>

      <div className="hero-grid container">
        <div className="hero-copy">
          <p className="hero-kicker">AI &amp; Data Science · Full-stack development</p>
          <h1>Building storefronts and tools for the web</h1>
          <p className="hero-summary">
            I’m Yash Bhadane, an AI &amp; Data Science student at D. Y. Patil
            College of Engineering, Akurdi. I build responsive web experiences
            with React, Node.js, and MongoDB.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#projects">Explore my work</a>
            <a className="button-secondary" href="#contact">Get in touch</a>
          </div>
          <p className="hero-study">B.Tech · 2024–2028</p>
        </div>

        <figure className="hero-portrait">
          <img
            src={`${process.env.PUBLIC_URL}/photo.jpg`}
            alt="Yash Bhadane outdoors"
            width="2383"
            height="1341"
            fetchPriority="high"
          />
          <figcaption>
            <span>Selected project</span>
            <a href="https://larora-studio.vercel.app/" target="_blank" rel="noopener noreferrer">
              Furniture Store <span aria-hidden="true">↗</span>
            </a>
          </figcaption>
        </figure>
      </div>
    </header>
  );
};

export default Header;
