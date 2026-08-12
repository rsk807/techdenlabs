"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
}

const STATIC_PARTICLES: Particle[] = Array.from({ length: 12 }).map((_, i) => ({
  id: i,
  x: (i * 8 + 15) % 100,
  y: (i * 12 + 19) % 100,
  size: (i % 3) + 2,
  duration: 22 + (i % 8),
  delay: -(i % 12),
  drift: (i % 2 === 0 ? 1 : -1) * (15 + (i % 15)),
}));

export default function BackgroundParticles() {
  const [particles] = useState<Particle[]>(STATIC_PARTICLES);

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
            x: [0, p.drift, 0],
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
