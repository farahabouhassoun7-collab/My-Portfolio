import React, { useEffect, useState } from "react";
import "./BottomBar.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faGithub,
  faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";

const BottomBar = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 1300); // يظهر بعد TopBar والنصوص
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`bottom-bar ${show ? "slide-up" : ""}`}>
          <div className="icons flex flex-4 gap-3">
            <a href="https://facebook.com/FarahAboHasson" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faFacebookF} />
            </a>
            <a href="https://instagram.com/farah_abou_hasson" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faInstagram} />
            </a>
            <a href="https://github.com/farahabouhassoun7-collab" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faGithub} />
            </a>
            <a href="https://linkedin.com/in/YourUsername" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faLinkedinIn} />
            </a>
          </div>
    </div>
  );
};

export default BottomBar;