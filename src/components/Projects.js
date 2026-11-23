import React from "react";
import useScrollAnimation from "../hooks/useScrollAnimation";

const Projects = () => {
  const { ref, isVisible } = useScrollAnimation();

  const projects = [
    {
      title: "Jewellery Store",
      description:
        "An elegant e-commerce storefront focused on product discovery and a refined shopping experience.",
      link: "https://jewellery-frontend-zeta.vercel.app/",
      tags: ["E-commerce", "Frontend", "Vercel"],
    },
    {
      title: "Furniture Store",
      description:
        "A polished furniture storefront with elegant product presentation and a refined browsing experience.",
      link: "https://larora-studio.vercel.app/",
      tags: ["E-commerce", "Frontend", "Vercel"],
    },
    {
      title: "Luxe Estate",
      description:
        "A premium real estate experience for exploring properties through a modern, visually engaging interface.",
      link: "https://luxe-estate-liart-two.vercel.app/",
      tags: ["Real Estate", "Frontend", "Vercel"],
    },
    {
      title: "Full Stack Villa Booking",
      description:
        "A booking platform for browsing villas, checking availability, and managing reservations through separate guest and admin portals.",
      userLink: "#",
      adminLink: "#",
      isDualButton: true,
      tags: ["React", "Express", "Node.js", "MongoDB", "Tailwind CSS"],
    },
    {
      title: "Chronix - E-Commerce Watch Store",
      description:
        "A watch storefront with product pages, a shopping cart, and a simulated checkout, built with HTML, CSS, and JavaScript.",
      link: "https://yashzz26.github.io/E-Commerce-Web-Store-Watches-/",
      tags: ["HTML5", "CSS3", "JavaScript", "UI/UX"],
    },
    {
      title: "Dynamic Weather App",
      description:
        "A weather app that uses an external API for current conditions, hourly and daily forecasts, humidity, and wind speed.",
      link: "https://yashzz26.github.io/Weather-App/",
      tags: ["JavaScript", "Weather API", "DOM Manipulation"],
    },
    {
      title: "SmartSpend - Expense Tracker App",
      description:
        "An expense tracker for logging and categorizing spending, with summaries saved in the browser.",
      link: "https://yashzz26.github.io/Budget-Expense-Tracker/",
      tags: ["JavaScript", "Local Storage", "Chart.js"],
    },
  ];

  return (
    <section
      id="projects"
      ref={ref}
      className={`scroll-hidden from-bottom ${isVisible ? "scroll-visible" : ""}`}>
      <h2>Selected work</h2>
      <div className="project-list">
        {projects.map((project, index) => (
          <div
            key={index}
            className={`project-card ${index === 0 ? "featured-card" : "normal-card"} scroll-hidden from-bottom stagger-${index + 1} ${isVisible ? "scroll-visible" : ""}`}>
            <div className="project-content">
              <div className="project-card-header">
                <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{project.title}</h3>
              </div>
              <p className="project-description">{project.description}</p>

              {project.tags && (
                <div className="project-tags" aria-label="Project technologies and category">
                  {project.tags.map((tag, tIndex) => (
                    <span key={tIndex} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="project-links">
                {project.isDualButton ? (
                  <>
                    <a
                      href={
                        project.userLink !== "#" ? project.userLink : undefined
                      }
                      onClick={
                        project.userLink === "#"
                          ? (e) => e.preventDefault()
                          : undefined
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn-user ${project.userLink === "#" ? "btn-disabled" : ""}`}
                      aria-disabled={project.userLink === "#"}>
                      User Portal
                    </a>
                    <a
                      href={
                        project.adminLink !== "#"
                          ? project.adminLink
                          : undefined
                      }
                      onClick={
                        project.adminLink === "#"
                          ? (e) => e.preventDefault()
                          : undefined
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn-admin ${project.adminLink === "#" ? "btn-disabled" : ""}`}
                      aria-disabled={project.adminLink === "#"}>
                      Admin Portal
                    </a>
                  </>
                ) : (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary">
                      Open live project <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
