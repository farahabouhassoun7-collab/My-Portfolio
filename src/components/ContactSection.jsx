import React, { forwardRef, useEffect, useState } from "react";
import "./Contact.css";

const ContactSection = forwardRef((props, ref) => {
  const [visible, setVisible] = useState(false);
  const [typedLine2, setTypedLine2] = useState("");

  const line1Text = "Ready to elevate your digital presence ?";
  const line2Text = "Let’s build something extraordinary together.";

  // Trigger on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.4 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);

  // Typing effect
  useEffect(() => {
    if (!visible) return;

    const words = line2Text.split(" ");
    let i = 0;
    let current = "";
    const timer = setTimeout(() => {
      const wordTimer = setInterval(() => {
        if (i >= words.length) {
          clearInterval(wordTimer);
          return;
        }
        current += (i === 0 ? "" : " ") + words[i];
        setTypedLine2(current);
        i++;
      }, 250);
    }, 300);

    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <section ref={ref} className="contact-section" id="contact">
      <div className="contact-container">
        <div className="left-content">
          <h2 className={`line l1 ${visible ? "show-slide" : ""}`}>
            {line1Text}
          </h2>
          <h2 className={`line l2 ${typedLine2 ? "show" : ""}`}>{typedLine2}</h2>
        </div>
        <div className={`right-content ${visible ? "show" : ""}`}>
          <a
            href="https://wa.me/963991193154"
            target="_blank"
            rel="noopener noreferrer"
            className="quantum-orb"
          >
            <div className="core">Contact Me</div>
            <div className="ring"></div>
          </a>
        </div>
      </div>
    </section>
  );
});

export default ContactSection;