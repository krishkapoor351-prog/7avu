import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FloatingPetals from "@/components/FloatingPetals";
import Sparkles from "@/components/Sparkles";
import TeddyMascot from "@/components/TeddyMascot";
import InteractiveRose from "@/components/InteractiveRose";
import FinalMessage from "@/components/FinalMessage";

const Index = () => {
  const [phase, setPhase] = useState<"intro" | "rose" | "ending">("intro");

  return (
    <div className="fixed inset-0 bg-background overflow-hidden flex items-center justify-center">
      <FloatingPetals />
      <Sparkles />

      {/* Teddy mascot */}
      <TeddyMascot delivering={phase === "ending"} />

      {/* Intro phase */}
      <AnimatePresence mode="wait">
        {phase === "intro" && (
          <motion.div
            key="intro"
            className="text-center z-10 px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6 }}
          >
            <motion.h1
              className="font-display text-5xl text-foreground text-glow mb-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Happy Rose Day
            </motion.h1>
            <motion.p
              className="text-sm text-muted-foreground font-body mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              I have something for you 🌹
            </motion.p>
            <motion.button
              className="font-body text-xs text-secondary-foreground bg-secondary/80 backdrop-blur-sm px-6 py-2.5 rounded-full border border-border shadow-md active:scale-95 transition-transform"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 0.6 }}
              onClick={() => setPhase("rose")}
              whileTap={{ scale: 0.92 }}
            >
              open it 💕
            </motion.button>
          </motion.div>
        )}

        {phase === "rose" && (
          <motion.div
            key="rose"
            className="z-10 flex flex-col items-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6 }}
          >
            <motion.p
              className="font-display text-2xl text-foreground text-glow mb-6"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              You Are This Rose 🌹
            </motion.p>
            <InteractiveRose onComplete={() => setPhase("ending")} />
          </motion.div>
        )}

        {phase === "ending" && (
          <motion.div
            key="ending"
            className="z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <FinalMessage />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;
