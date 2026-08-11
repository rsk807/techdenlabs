"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

export default function BackgroundParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate static seed particles after mount (fewer particles on mobile for performance)
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 6 : 15;
    const generated = Array.from({ length: particleCount }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage
      y: Math.random() * 100, // percentage
      size: Math.random() * 3 + 2, // px
      duration: Math.random() * 20 + 20, // seconds
      delay: Math.random() * -20, // negative delay so they start pre-animated
    }));
    setParticles(generated);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-20">
      {/* Radial Glass Glow Spots */}
      <div
        className="absolute w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] rounded-full bg-primary-blue/10 blur-[80px] sm:blur-[130px] top-[-10%] left-[-10%] animate-pulse-subtle"
        style={{ animationDuration: "12s" }}
      />
      <div
        className="absolute w-[350px] h-[350px] sm:w-[600px] sm:h-[600px] rounded-full bg-accent-sky/5 blur-[90px] sm:blur-[150px] bottom-[-20%] right-[-10%] animate-pulse-subtle"
        style={{ animationDuration: "18s" }}
      />
      <div
        className="absolute w-[280px] h-[280px] sm:w-[450px] sm:h-[450px] rounded-full bg-primary-blue/8 blur-[70px] sm:blur-[120px] top-[40%] left-[30%] animate-pulse-subtle"
        style={{ animationDuration: "15s" }}
      />

      {/* Floating Micro-Particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white/20 backdrop-blur-sm"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            boxShadow: "0 0 8px rgba(255, 255, 255, 0.3)",
          }}
          animate={{
            y: [0, -80, 0],
            x: [0, Math.random() * 40 - 20, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
