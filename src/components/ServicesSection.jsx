import React, { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLaptopCode,
  faPaintBrush,
  faMobileAlt,
  faChartLine,
} from "@fortawesome/free-solid-svg-icons";
import "./Services.css";

const services = [
  {
    id: 1,
    icon: faLaptopCode,
    title: "Web Development",
    desc: "Modern responsive websites with clean architecture.",
  },
  {
    id: 2,
    icon: faPaintBrush,
    title: "UI / UX Design",
    desc: "Interfaces that feel intuitive and visually powerful.",
  },
  {
    id: 3,
    icon: faMobileAlt,
    title: "Mobile Apps",
    desc: "Cross-platform applications with smooth performance.",
  },
  {
    id: 4,
    icon: faChartLine,
    title: "SEO Optimization",
    desc: "Boost visibility and rank higher on search engines.",
  },
];

export default function ServicesSection() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.25 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="services-section" id="services">
      <div className="services-container">
        <h2 className={`services-title ${visible ? "show-title" : ""}`}>
          What Can I Do For You ?
        </h2>

        <div className="services-3d-wrapper">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`service-card ${
                visible ? "show-card" : ""
              }`}
              style={{ transitionDelay: `${index * 0.25}s` }}
            >
              <div className="card-inner">
                <div className="service-icon">
                  <FontAwesomeIcon icon={service.icon} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}