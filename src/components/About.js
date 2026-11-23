import React from "react";
import useScrollAnimation from "../hooks/useScrollAnimation";

const About = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="about"
      ref={ref}
      className={`scroll-hidden from-left ${isVisible ? "scroll-visible" : ""}`}>
      <h2>About</h2>
      <div className="about-copy">
        <p>
          I study Artificial Intelligence and Data Science at D. Y. Patil College
          of Engineering, Akurdi, and build web applications with React,
          JavaScript, Node.js, and MongoDB.
        </p>
        <p>
          My projects range from storefronts and booking experiences to small
          everyday tools. I’m also developing my skills in machine learning and
          data-driven problem solving.
        </p>
      </div>
    </section>
  );
};

export default About;
