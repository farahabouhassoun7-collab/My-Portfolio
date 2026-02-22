import React, { useEffect, useRef, useState } from "react";
import "./AboutMe.css";
import aboutImage from "../assets/images/MyImage.png";

const AboutMe = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [animationDone, setAnimationDone] = useState(false); // لتكرار الانيميشن مرة واحدة فقط

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animationDone) {
          setVisible(true);
          setAnimationDone(true); // بعد الظهور الأول، يمنع إعادة الانيميشن
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [animationDone]);

  return (
    <section ref={sectionRef} id="aboutMe" className={`about-section ${visible ? "visible" : ""}`}>
      <div className="about-center-container">
        {/* النصوص على اليسار */}
        <div className="about-text-section">
          <h2 className="about-title">About Me</h2>
          <div className="about-text">
            {[
              "I’m Farah Abou Hassoun, a fourth-year Information Engineering student specializing in Artificial Intelligence.",
              "AI trained me to think in systems — to analyze, structure, and understand complexity.",
              "Front-End development taught me how to transform that logic into something alive.",
              "I’m drawn to the space where precision meets aesthetics — where clean architecture blends with fluid interaction, and where subtle details shape powerful experiences.",
              "I don’t build interfaces just to function. I build them to flow. To respond. To breathe.",
              "I’m not chasing trends. I’m engineering experiences — and this universe is only getting started."
            ].map((text, i) => (
              <p key={i} style={{ animationDelay: `${(i + 1) * 0.2}s`, }}>{text}</p>
            ))}
          </div>
        </div>

        {/* الصورة على اليمين */}
        <div className="about-image-section">
          <div className="image-wrapper">
            <img src={aboutImage} alt="Farah" className="about-image" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;