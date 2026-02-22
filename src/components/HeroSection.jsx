import { useEffect, useState } from "react";
import TopBar from "./TopBar";
import BottomBar from "./BottomBar";
import "./HeroSection.css";

const HeroSection = () => {
  const [phase, setPhase] = useState("hello");
  const [showTopBar, setShowTopBar] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPhase("intro");
      setShowTopBar(true);
    }, 3500); // مدة ظهور <Hello World!/>

    return () => clearTimeout(timer);
  }, []);

  const title = "Creative Front-End Developer";

  return (
    <section className="hero-section" id="home">
      {/* TopBar */}
      <TopBar show={showTopBar} />

      {/* Hello World */}
      {phase === "hello" && (
        <h1 className="hello-text text-4xl md:text-6xl lg:text-8xl">
          {"<Hello World!/>"}
        </h1>
      )}

      {/* Intro Section */}
      {phase === "intro" && (
        <div className="intro-wrapper">
          <h1 className="name-slide">
            I am<span>Farah</span>
          </h1>
          <h2 className="typewriter">
            {title.split("").map((char, index) => (
              <span key={index} style={{ animationDelay: `${index * 0.05}s` }}>
                {char}
              </span>
            ))}
          </h2>
          <p className="creative-text">Code your vision, See it live</p>

          {/* BottomBar داخل الهيرو */}
          <BottomBar />
        </div>
      )}
    </section>
  );
};

export default HeroSection;