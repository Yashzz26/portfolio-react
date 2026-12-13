import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import useScrollAnimation from "../hooks/useScrollAnimation";

const MARQUEE_ROWS = [
  {
    id: "programming-and-fullstack",
    direction: "rtl",
    duration: "46s",
    ariaLabel: "Programming and full-stack development technologies",
    items: [
      { name: "C++", iconId: "cpp", themed: false },
      { name: "Python", iconId: "python", themed: true },
      { name: "JavaScript", iconId: "javascript", themed: false },
      { name: "HTML5", iconId: "html", themed: false },
      { name: "CSS3", iconId: "css", themed: false },
      { name: "React.js", iconId: "react", themed: true },
      { name: "Bootstrap", iconId: "bootstrap", themed: false },
      { name: "Vite", iconId: "vite", themed: true },
      { name: "Three.js", iconId: "threejs", themed: true },
      { name: "Node.js", iconId: "nodejs", themed: true },
      { name: "Express.js", iconId: "expressjs", themed: true },
      { name: "MongoDB", iconId: "mongodb", themed: false },
      { name: "MySQL", iconId: "mysql", themed: true },
      { name: "Firebase", iconId: "firebase", themed: true },
    ],
  },
  {
    id: "data-science-devops-and-tools",
    direction: "ltr",
    duration: "56s",
    ariaLabel: "Data science, DevOps, and developer tools",
    items: [
      { name: "NumPy", iconId: "numpy", themed: true },
      { name: "Pandas", iconId: "pandas", themed: true },
      { name: "Scikit-learn", iconId: "scikitlearn", themed: true },
      { name: "Matplotlib", iconId: "matplotlib", themed: true },
      { name: "Seaborn", iconId: "seaborn", themed: true },
      { name: "Jupyter Notebook", iconId: "jupyter", themed: true },
      { name: "Git", iconId: "git", themed: true },
      { name: "GitHub", iconId: "github", themed: true },
      { name: "VS Code", iconId: "vscode", themed: true },
      { name: "Vercel", iconId: "vercel", themed: true },
      { name: "Render", iconId: "render", themed: true },
      { name: "GitHub Actions", iconId: "githubactions", themed: true },
      { name: "GitHub Copilot", iconId: "githubcopilot", themed: true },
      { name: "Google Antigravity", iconId: "antigravity", themed: true },
      { name: "OpenAI Codex", iconId: "codex", themed: true },
    ],
  },
];

const getSkillIconSrc = (item, theme) => {
  const fileName = item.themed ? `${item.iconId}-${theme}.svg` : `${item.iconId}.svg`;
  return `${process.env.PUBLIC_URL}/icons/skills/${fileName}`;
};

const SkillList = ({ items, iconTheme, hidden = false }) => (
  <ul className="skills-marquee-list" aria-hidden={hidden || undefined}>
    {items.map((item) => (
      <li className="skill-marquee-item" key={hidden ? `${item.name}-copy` : item.name}>
        <span className="skill-icon" aria-hidden="true">
          <img
            src={getSkillIconSrc(item, iconTheme)}
            alt=""
            width="32"
            height="32"
            decoding="async"
            draggable={false}
          />
        </span>
        <span>{item.name}</span>
      </li>
    ))}
  </ul>
);

const Skills = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { isDarkMode } = useContext(ThemeContext);
  const iconTheme = isDarkMode ? "dark" : "light";

  return (
    <section
      id="skills"
      className={`scroll-hidden from-bottom ${isVisible ? "scroll-visible" : ""}`}
      ref={ref}
    >
      <h2>Tools I use</h2>
      <div className="skills-marquee" role="region" aria-label="Technologies and development skills">
        {MARQUEE_ROWS.map((row) => (
          <div
            key={row.id}
            className={`skills-marquee-row skills-marquee-row--${row.direction}`}
            aria-label={row.ariaLabel}
          >
            <div
              className="skills-marquee-track"
              style={{ "--marquee-duration": row.duration }}
            >
              <SkillList items={row.items} iconTheme={iconTheme} />
              <SkillList items={row.items} iconTheme={iconTheme} hidden />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
