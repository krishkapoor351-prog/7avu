import { motion } from "framer-motion";

const FinalMessage = () => {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center px-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2.5, duration: 1.5 }}
    >
      {/* Backdrop to make text readable */}
      <motion.div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
      />
      <div className="text-center relative z-10">
        <motion.p
          className="font-display text-4xl leading-relaxed"
          style={{ color: "hsl(348, 80%, 40%)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3, duration: 1 }}
        >
          This rose is yours.
        </motion.p>
        <motion.p
          className="font-display text-4xl mt-2"
          style={{ color: "hsl(348, 80%, 40%)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4, duration: 1 }}
        >
          Only yours. 💗
        </motion.p>
        <motion.div
          className="mt-8 flex justify-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 5.5, duration: 1 }}
        >
          {["🌹", "💕", "🌹"].map((emoji, i) => (
            <motion.span
              key={i}
              className="text-3xl"
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            >
              {emoji}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default FinalMessage;
