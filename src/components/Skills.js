import React, { useContext } from "react";
import { FaMobileAlt, FaRocket } from "react-icons/fa";
import { ThemeContext } from "../context/ThemeContext";
import useScrollAnimation from "../hooks/useScrollAnimation";
import { InfiniteSlider } from "./core/infinite-slider";

const SKILL_ITEMS = [
  { iconId: "html", title: "HTML5" },
  { iconId: "css", title: "CSS3" },
  { iconId: "js", title: "JavaScript (ES6+)" },
  { iconId: "react", title: "React.js" },
  { iconId: "nodejs", title: "Node.js" },
  { iconId: "express", title: "Express.js" },
  { iconId: "mongodb", title: "MongoDB" },
  { iconId: "firebase", title: "Firebase" },
  { fallback: <FaMobileAlt />, title: "Responsive Web Design" },
  { iconId: "git", title: "Git" },
  { iconId: "github", title: "GitHub" },
  { fallback: <FaRocket />, title: "Web Performance Optimization" },
  { iconId: "bootstrap", title: "Bootstrap" },
  { iconId: "tailwind", title: "Tailwind" },
];

const Skills = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { isDarkMode } = useContext(ThemeContext);
  const iconTheme = isDarkMode ? "dark" : "light";

  return (
    <section
      id="skills"
      className={`scroll-hidden from-bottom ${isVisible ? "scroll-visible" : ""}`}
      ref={ref}>
      <h2>Tools I use</h2>
      <InfiniteSlider
        className="skills-marquee"
        gap={24}
        speed={36}
        speedOnHover={0}
        reverse
        ariaLabel="Technologies and development skills"
      >
        {SKILL_ITEMS.map((item) => (
          <span className="skill-marquee-item" key={item.title}>
            <span className="skill-icon" aria-hidden="true">
              {item.iconId ? (
                <img
                  src={`https://skillicons.dev/icons?i=${item.iconId}&theme=${iconTheme}`}
                  alt=""
                  width="32"
                  height="32"
                  decoding="async"
                  draggable={false}
                />
              ) : (
                item.fallback
              )}
            </span>
            <span>{item.title}</span>
          </span>
        ))}
      </InfiniteSlider>
    </section>
  );
};

export default Skills;
