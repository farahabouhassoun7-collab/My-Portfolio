

import Aos from "aos";
import "aos/dist/aos.css";
import HeroSection from "../components/HeroSection";
import HeroSpace from "../components/HeroSpace";
import { useEffect, useRef } from "react";
import TopBar from "../components/TopBar";
import AboutMe from "../components/AboutMe";
import ProjectsSection from "../components/ProjectsSection";
import ServicesSection from "../components/ServicesSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

function Home() {
  // Ref للكونتاكت
  const contactRef = useRef(null);

  useEffect(() => {
    Aos.init({});
  }, []);

  return (
     <div>
      <HeroSpace />
      <TopBar />
      <HeroSection />
      <AboutMe />
      <ProjectsSection />
      <ServicesSection />
      <ContactSection ref={contactRef} />
      <Footer contactRef={contactRef} />
    </div>
  )

}
export default Home