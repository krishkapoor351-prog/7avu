import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PETAL_MESSAGES = [
  "You're beautiful like this rose 🌹",
  "Soft. Bright. Special.",
  "Just like you 😉",
  "You make me smile 💕",
  "My favourite person 🥰",
];

interface InteractiveRoseProps {
  onComplete: () => void;
}

type RoseState = "bud" | "bloomed" | "scattered" | "done";

interface FloatingPetalMsg {
  id: number;
  message: string;
  x: number;
  delay: number;
}

const InteractiveRose = ({ onComplete }: InteractiveRoseProps) => {
  const [state, setState] = useState<RoseState>("bud");
  const [floatingMessages, setFloatingMessages] = useState<FloatingPetalMsg[]>([]);
  const [tapHint, setTapHint] = useState(true);

  const handleTap = () => {
    if (state === "bud") {
      setState("bloomed");
      setTapHint(false);
      setTimeout(() => setTapHint(true), 2000);
    } else if (state === "bloomed") {
      setState("scattered");
      setTapHint(false);
      const msgs: FloatingPetalMsg[] = PETAL_MESSAGES.map((message, i) => ({
        id: i,
        message,
        x: -60 + Math.random() * 120,
        delay: i * 0.6,
      }));
      setFloatingMessages(msgs);

      setTimeout(() => {
        setState("done");
        onComplete();
      }, PETAL_MESSAGES.length * 600 + 2500);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4 relative">
      {/* Floating petal messages */}
      <AnimatePresence>
        {floatingMessages.map((pm) => (
          <motion.div
            key={pm.id}
            className="absolute z-30 text-center"
            initial={{ opacity: 0, y: 0, x: 0 }}
            animate={{
              opacity: [0, 1, 1, 0],
              y: -180 - pm.id * 30,
              x: pm.x,
            }}
            transition={{
              duration: 2.5,
              delay: pm.delay,
              ease: "easeOut",
            }}
          >
            <div className="bg-primary-foreground/90 backdrop-blur-sm text-foreground px-4 py-2 rounded-2xl text-xs font-body shadow-lg border border-border whitespace-nowrap">
              {pm.message}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* The Rose */}
      <motion.div
        className="cursor-pointer relative"
        onClick={handleTap}
        whileTap={{ scale: 0.95 }}
      >
        {/* Paper bouquet wrapper */}
        <svg
          width="160"
          height="220"
          viewBox="0 0 160 220"
          className="drop-shadow-xl"
        >
          {/* Paper wrap */}
          <path
            d="M50 130 L30 210 L80 195 L130 210 L110 130"
            fill="hsl(var(--cream))"
            stroke="hsl(var(--border))"
            strokeWidth="1"
          />
          <path
            d="M55 135 L40 200 L80 188 L120 200 L105 135"
            fill="hsl(var(--rose-blush))"
            opacity="0.4"
          />
          {/* Ribbon */}
          <path
            d="M60 145 Q80 155 100 145"
            fill="none"
            stroke="hsl(var(--rose-deep))"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="80" cy="148" r="4" fill="hsl(var(--rose-deep))" />

          {/* Stem */}
          <line
            x1="80"
            y1="130"
            x2="80"
            y2="75"
            stroke="hsl(130, 40%, 35%)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Leaf left */}
          <motion.path
            d="M80 110 Q65 100 60 108 Q65 115 80 110"
            fill="hsl(130, 40%, 40%)"
            animate={state !== "bud" ? { rotate: [0, 5, 0] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ transformOrigin: "80px 110px" }}
          />
          {/* Leaf right */}
          <motion.path
            d="M80 95 Q95 85 100 93 Q95 100 80 95"
            fill="hsl(130, 40%, 45%)"
            animate={state !== "bud" ? { rotate: [0, -5, 0] } : {}}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            style={{ transformOrigin: "80px 95px" }}
          />

          {/* Rose bud state */}
          {state === "bud" && (
            <g>
              <ellipse cx="80" cy="60" rx="16" ry="22" fill="hsl(var(--rose-deep))" />
              <ellipse cx="80" cy="55" rx="10" ry="14" fill="hsl(var(--rose-petal))" />
              <ellipse cx="80" cy="52" rx="6" ry="8" fill="hsl(var(--primary))" />
              {/* Sepal */}
              <path d="M65 72 Q72 60 80 75" fill="hsl(130, 40%, 35%)" />
              <path d="M95 72 Q88 60 80 75" fill="hsl(130, 40%, 35%)" />
            </g>
          )}

          {/* Rose bloomed state */}
          {state === "bloomed" && (
            <motion.g
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              style={{ transformOrigin: "80px 58px" }}
            >
              {/* Outer petals */}
              <ellipse cx="60" cy="58" rx="14" ry="18" fill="hsl(var(--rose-deep))" transform="rotate(-30, 60, 58)" />
              <ellipse cx="100" cy="58" rx="14" ry="18" fill="hsl(var(--rose-deep))" transform="rotate(30, 100, 58)" />
              <ellipse cx="70" cy="42" rx="13" ry="16" fill="hsl(var(--rose-petal))" transform="rotate(-15, 70, 42)" />
              <ellipse cx="90" cy="42" rx="13" ry="16" fill="hsl(var(--rose-petal))" transform="rotate(15, 90, 42)" />
              {/* Middle petals */}
              <ellipse cx="75" cy="52" rx="12" ry="15" fill="hsl(var(--primary))" transform="rotate(-10, 75, 52)" />
              <ellipse cx="85" cy="52" rx="12" ry="15" fill="hsl(var(--primary))" transform="rotate(10, 85, 52)" />
              {/* Center */}
              <circle cx="80" cy="52" r="10" fill="hsl(var(--rose-deep))" />
              <circle cx="80" cy="50" r="6" fill="hsl(var(--primary))" />
              {/* Center swirl */}
              <path d="M77 50 Q80 46 83 50 Q80 54 77 50" fill="hsl(var(--rose-petal))" opacity="0.8" />
            </motion.g>
          )}

          {/* Rose scattered — fading center */}
          {state === "scattered" && (
            <motion.g
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 2, delay: 1 }}
              style={{ transformOrigin: "80px 58px" }}
            >
              <circle cx="80" cy="55" r="8" fill="hsl(var(--rose-petal))" />
              <circle cx="80" cy="53" r="4" fill="hsl(var(--primary))" />
            </motion.g>
          )}
        </svg>

        {/* Glow effect when bloomed */}
        {state === "bloomed" && (
          <motion.div
            className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-24 rounded-full"
            style={{
              background: "radial-gradient(circle, hsl(var(--primary) / 0.3), transparent 70%)",
            }}
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </motion.div>

      {/* Tap hint */}
      <AnimatePresence>
        {tapHint && state !== "scattered" && state !== "done" && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-xs text-muted-foreground font-body mt-2"
          >
            {state === "bud" ? "tap the rose 💫" : "tap again ✨"}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InteractiveRose;
