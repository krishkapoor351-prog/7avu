import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Petal {
  id: number;
  x: number;
  delay: number;
  duration: number;
  size: number;
  rotation: number;
}

const FloatingPetals = () => {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    const generated: Petal[] = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 8 + Math.random() * 6,
      size: 12 + Math.random() * 14,
      rotation: Math.random() * 360,
    }));
    setPetals(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute"
          style={{
            left: `${petal.x}%`,
            top: -30,
            width: petal.size,
            height: petal.size,
          }}
          animate={{
            y: ["0vh", "105vh"],
            x: [0, Math.sin(petal.id) * 50, Math.cos(petal.id) * 30, 0],
            rotate: [0, petal.rotation, petal.rotation * 2, 360],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <svg viewBox="0 0 30 30" className="w-full h-full opacity-60">
            <ellipse
              cx="15"
              cy="15"
              rx="8"
              ry="13"
              fill="hsl(var(--rose-petal))"
              transform={`rotate(${petal.rotation}, 15, 15)`}
            />
            <ellipse
              cx="15"
              cy="15"
              rx="6"
              ry="10"
              fill="hsl(var(--rose-light))"
              opacity="0.5"
              transform={`rotate(${petal.rotation + 20}, 15, 15)`}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingPetals;
