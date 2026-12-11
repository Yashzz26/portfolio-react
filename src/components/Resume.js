import React from "react";
import useScrollAnimation from "../hooks/useScrollAnimation";

const Resume = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="resume"
      ref={ref}
      className={`scroll-hidden from-scale ${isVisible ? "scroll-visible" : ""}`}>
      <h2>Resume</h2>
      <a
        href={`${process.env.PUBLIC_URL}/Yash_Resume.pdf`}
        download="Yash_Resume.pdf"
        className="resume-btn"
      >
        Download resume
      </a>
    </section>
  );
};

export default Resume;
