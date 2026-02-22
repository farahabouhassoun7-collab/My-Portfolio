import React, { useState, useEffect, useRef } from "react";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faEye } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./Projects.css";

import project1 from "../assets/images/Travel.jpg";
import project2 from "../assets/images/Zen.jpg";
import project3 from "../assets/images/Build.jpg";
import project4 from "../assets/images/hero.webp";

const projectsData = [
  { id: 1, title: "Travel Scape", image: project1, live: "#", code: "#" },
  { id: 2, title: "Zen Project", image: project2, live: "https://zen-project.onrender.com/", code: "#" },
  { id: 3, title: "Eco Build", image: project3, live: "#", code: "#" },
  { id: 4, title: "Project 4", image: project4, live: "#", code: "#" },
];

export default function ProjectsSection() {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  const next = () => {
    setActive((prev) => (prev + 1) % projectsData.length);
  };

  const prev = () => {
    setActive((prev) =>
      prev === 0 ? projectsData.length - 1 : prev - 1
    );
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const getPosition = (index) => {
    const diff = index - active;

    if (diff === 0) return "active";
    if (diff === 1 || diff === -projectsData.length + 1) return "right";
    if (diff === -1 || diff === projectsData.length - 1) return "left";
    return "hidden";
  };

  return (
    <section ref={sectionRef} className="projects-section" id="projects">
      <div className="projects-container">

        <h2 className={`projects-title ${visible ? "show-title" : ""}`}>
          My Recent Projects
        </h2>

        <div className={`slider-3d ${visible ? "show-slider" : ""}`}>

          <button className="arrow left" onClick={prev}>❮</button>

          <div className="cards-container">
            {projectsData.map((project, index) => (
              <div
                key={project.id}
                className={`card-wrapper ${getPosition(index)}`}
              >
                <div className="project-card">
                  <div className="card-image">
                    <img src={project.image} alt={project.title} />
                  </div>

                  <h3 className="card-title">{project.title}</h3>

                  <div className="card-links">
                    <a href={project.live} target="_blank" rel="noreferrer">
                      <FontAwesomeIcon icon={faEye} />
                    </a>
                    <a href={project.code} target="_blank" rel="noreferrer">
                      <FontAwesomeIcon icon={faGithub} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="arrow right" onClick={next}>❯</button>

        </div>

      </div>
    </section>
  );
}