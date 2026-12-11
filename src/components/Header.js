import React, { useContext } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import { ThemeContext } from "../context/ThemeContext";
import { Marker, MarkerGroup } from "./MarkerText";

const Header = () => {
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);
  const nextTheme = isDarkMode ? "light" : "dark";

  return (
    <header className="site-header" id="home">
      <div className="site-nav container">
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
          <h1>Building storefronts and tools for the web</h1>
          <MarkerGroup as="div" className="hero-summary">
            <p>
              I’m <strong>Yash Bhadane</strong>, a{" "}
              <Marker variant="highlight" order={0}>
                Full-Stack Developer
              </Marker>{" "}
              and Artificial Intelligence &amp; Data Science student at D. Y.
              Patil College of Engineering, Akurdi.
            </p>
            <p>
              I build modern web applications with a focus on{" "}
              <Marker variant="underline" order={1}>
                clean design
              </Marker>
              , seamless user experiences, and efficient backend architecture.
              My expertise lies in{" "}
              <Marker variant="box" order={2}>
                React, Node.js, Express.js
              </Marker>
              , MongoDB, and MySQL.
            </p>
            <p>
              My projects range from interactive{" "}
              <Marker variant="underline" order={3}>
                3D web experiences
              </Marker>{" "}
              and e-commerce platforms to intelligent management systems.
            </p>
            <p>
              Beyond development, I’m exploring Artificial Intelligence,{" "}
              <Marker variant="circle" order={4}>
                Machine Learning
              </Marker>
              , and emerging technologies. I believe in continuous learning,
              creative problem-solving, and building digital experiences that{" "}
              <Marker variant="highlight" order={5}>
                make a difference
              </Marker>
              .
            </p>
          </MarkerGroup>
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
