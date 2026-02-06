import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BUBBLES = [
  "Chatt hatt 😳",
  "Ghar aau kya? 🥺",
  "You look cute today 💕",
  "Hehe 🙈",
  "Tap the rose! 🌹",
];

interface TeddyMascotProps {
  delivering?: boolean;
}

const TeddyMascot = ({ delivering = false }: TeddyMascotProps) => {
  const [bubble, setBubble] = useState<string | null>(null);
  const [isWaving, setIsWaving] = useState(false);

  useEffect(() => {
    if (delivering) return;

    const showBubble = () => {
      const msg = BUBBLES[Math.floor(Math.random() * BUBBLES.length)];
      setBubble(msg);
      setTimeout(() => setBubble(null), 3000);
    };

    const interval = setInterval(() => {
      if (Math.random() > 0.4) {
        showBubble();
      }
      setIsWaving(true);
      setTimeout(() => setIsWaving(false), 1500);
    }, 5000);

    const firstTimeout = setTimeout(showBubble, 2000);

    return () => {
      clearInterval(interval);
      clearTimeout(firstTimeout);
    };
  }, [delivering]);

  if (delivering) {
    return (
      <motion.div
        className="fixed z-50"
        initial={{ bottom: 20, left: 20 }}
        animate={{
          left: "50%",
          bottom: "15%",
          x: "-50%",
          scale: 1.4,
        }}
        transition={{ duration: 2, ease: "easeInOut" }}
      >
        <TeddySVG isWaving={false} />
        <motion.div
          className="absolute -top-3 -right-1"
          animate={{ rotate: [0, -10, 10, 0] }}
          transition={{ duration: 0.5, repeat: 3 }}
        >
          <span className="text-2xl">🌹</span>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <div className="fixed bottom-4 left-4 z-40">
      <AnimatePresence>
        {bubble && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.8 }}
            className="absolute -top-14 left-8 bg-primary-foreground text-foreground px-3 py-1.5 rounded-2xl rounded-bl-sm text-xs font-body shadow-lg whitespace-nowrap border border-border"
          >
            {bubble}
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="cursor-pointer"
        onClick={() => {
          const msg = BUBBLES[Math.floor(Math.random() * BUBBLES.length)];
          setBubble(msg);
          setTimeout(() => setBubble(null), 3000);
        }}
      >
        <TeddySVG isWaving={isWaving} />
      </motion.div>
    </div>
  );
};

const TeddySVG = ({ isWaving }: { isWaving: boolean }) => (
  <svg width="60" height="70" viewBox="0 0 60 70" fill="none" className="drop-shadow-lg">
    {/* Ears */}
    <circle cx="14" cy="14" r="10" fill="hsl(var(--teddy-brown))" />
    <circle cx="46" cy="14" r="10" fill="hsl(var(--teddy-brown))" />
    <circle cx="14" cy="14" r="6" fill="hsl(var(--teddy-light))" />
    <circle cx="46" cy="14" r="6" fill="hsl(var(--teddy-light))" />
    {/* Head */}
    <circle cx="30" cy="28" r="20" fill="hsl(var(--teddy-brown))" />
    {/* Face */}
    <ellipse cx="30" cy="32" rx="12" ry="10" fill="hsl(var(--teddy-light))" />
    {/* Eyes */}
    <g className="animate-blink" style={{ transformOrigin: "30px 26px" }}>
      <circle cx="22" cy="26" r="2.5" fill="hsl(var(--foreground))" />
      <circle cx="38" cy="26" r="2.5" fill="hsl(var(--foreground))" />
      <circle cx="23" cy="25" r="1" fill="white" />
      <circle cx="39" cy="25" r="1" fill="white" />
    </g>
    {/* Nose */}
    <ellipse cx="30" cy="31" rx="3" ry="2" fill="hsl(var(--rose-deep))" />
    {/* Mouth */}
    <path d="M27 34 Q30 37 33 34" stroke="hsl(var(--foreground))" strokeWidth="1" fill="none" strokeLinecap="round" />
    {/* Body */}
    <ellipse cx="30" cy="55" rx="16" ry="14" fill="hsl(var(--teddy-brown))" />
    <ellipse cx="30" cy="55" rx="10" ry="10" fill="hsl(var(--teddy-light))" />
    {/* Left arm */}
    <motion.ellipse
      cx="12"
      cy="50"
      rx="6"
      ry="10"
      fill="hsl(var(--teddy-brown))"
      animate={isWaving ? { rotate: [0, -30, 0, -30, 0] } : {}}
      transition={{ duration: 1 }}
      style={{ transformOrigin: "16px 44px" }}
    />
    {/* Right arm holding mini rose */}
    <ellipse cx="48" cy="50" rx="6" ry="10" fill="hsl(var(--teddy-brown))" />
    {/* Mini rose in right hand */}
    <circle cx="52" cy="43" r="4" fill="hsl(var(--rose-deep))" />
    <line x1="52" y1="47" x2="52" y2="54" stroke="hsl(130, 40%, 35%)" strokeWidth="1.5" />
  </svg>
);

export default TeddyMascot;
