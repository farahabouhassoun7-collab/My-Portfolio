import React, { useEffect, useState } from "react";
import "./Footer.css";

export default function Footer({ contactRef }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!contactRef?.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.8 } // يظهر لما الكونتاكت تقريباً كامل
    );

    observer.observe(contactRef.current);

    return () => observer.disconnect();
  }, [contactRef]);

  return (
    <footer className={`footer ${visible ? "show-footer" : ""}`}>
      <div className="footer-line"></div>
      <p className="footer-text">
        © 2026 All rights reserved by Farah Abou Hassoun
      </p>
    </footer>
  );
}