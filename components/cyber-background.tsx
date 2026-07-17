"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const particles = Array.from({ length: 28 }, (_, index) => ({
  id: index,
  x: (index * 37 + 11) % 100,
  y: (index * 53 + 7) % 100,
  delay: (index % 8) * 0.35,
  duration: 4 + (index % 5),
}));

export function CyberBackground({ color = "#00F5FF" }: { color?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="cyber-bg" aria-hidden="true" style={{ "--accent": color } as React.CSSProperties}>
      <div className="grid-plane" />
      <div className="scanlines" />
      <div className="orb orb-one" />
      <div className="orb orb-two" />
      <div className="particle-field">
        {particles.map((particle) => (
          <motion.span
            key={particle.id}
            className="particle"
            style={{ left: `${particle.x}%`, top: `${particle.y}%` }}
            animate={reduceMotion ? undefined : { opacity: [0.15, 0.9, 0.15], scale: [1, 1.7, 1] }}
            transition={{ duration: particle.duration, delay: particle.delay, repeat: Infinity }}
          />
        ))}
      </div>
    </div>
  );
}

export function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const move = (event: MouseEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
      setVisible(true);
    };
    const leave = () => setVisible(false);
    window.addEventListener("mousemove", move);
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <motion.div
      className="custom-cursor"
      aria-hidden="true"
      animate={{ x: position.x - 10, y: position.y - 10, opacity: visible ? 1 : 0 }}
      transition={{ type: "spring", damping: 28, stiffness: 500, mass: 0.2 }}
    />
  );
}
