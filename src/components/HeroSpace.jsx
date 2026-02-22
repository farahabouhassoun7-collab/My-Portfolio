// 3
// src/components/HeroSpace.jsx
import React, { useRef, useEffect } from "react";

function HeroSpace() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    // إنشاء النجوم
    const stars = [];
    const numStars = 200;

    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.2 + 0.3, // أصغر حجم
        speed: Math.random() * 0.2 + 0.05, // حركة أبطأ
        alpha: Math.random() * 0.9 + 0.1, // لمعة
        color: Math.random() < 0.7 ? "rgba(180,0,255,ALPHA)" : "rgba(255,255,255,ALPHA)" // موف + أبيض
      });
    }

    function draw() {
      // خلفية سوداء موف قاتمة
      ctx.fillStyle = "#0a0015";
      ctx.fillRect(0, 0, width, height);

      // رسم النجوم فقط
      for (let star of stars) {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = star.color.replace("ALPHA", star.alpha.toString());
        ctx.fill();

        // حركة النجوم لأعلى
        star.y -= star.speed;
        if (star.y < 0) star.y = height;

        // تأثير اللمعة العشوائي
        star.alpha += (Math.random() - 0.5) * 0.05;
        if (star.alpha < 0.1) star.alpha = 0.1;
        if (star.alpha > 1) star.alpha = 1;
      }

      requestAnimationFrame(draw);
    }

    draw();

    // تحديث حجم canvas عند تغيير الشاشة
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return <canvas ref={canvasRef} style={{ position: "fixed", top: 0, left: 0, zIndex: -1 }} />;
}

export default HeroSpace;