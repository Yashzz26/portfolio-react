import React from "react";
import useScrollAnimation from "../hooks/useScrollAnimation";
import { InfiniteSlider } from "./core/infinite-slider";
import {
  SiHtml5,
  SiCsswizardry,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGit,
  SiGithub,
  SiBootstrap,
  SiTailwindcss,
} from "react-icons/si";
import { FaMobileAlt, FaRocket } from "react-icons/fa";

const techLogos = [
  { node: <SiHtml5 />, title: "HTML5" },
  { node: <SiCsswizardry />, title: "CSS3" },
  { node: <SiJavascript />, title: "JavaScript (ES6+)" },
  { node: <SiReact />, title: "React.js" },
  { node: <SiNodedotjs />, title: "Node.js" },
  { node: <SiExpress />, title: "Express.js" },
  { node: <SiMongodb />, title: "MongoDB" },
  { node: <FaMobileAlt />, title: "Responsive Web Design" },
  { node: <SiGit />, title: "Git" },
  { node: <SiGithub />, title: "GitHub" },
  { node: <FaRocket />, title: "Web Performance Optimization" },
  { node: <SiBootstrap />, title: "Bootstrap" },
  { node: <SiTailwindcss />, title: "Tailwind" },
];

const Skills = () => {
  const { ref, isVisible } = useScrollAnimation();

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
        {techLogos.map((item) => (
          <span className="skill-marquee-item" key={item.title}>
            <span className="skill-icon" aria-hidden="true">{item.node}</span>
            <span>{item.title}</span>
          </span>
        ))}
      </InfiniteSlider>
    </section>
  );
};

export default Skills;
