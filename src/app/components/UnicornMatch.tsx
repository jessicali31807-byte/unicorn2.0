import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export function UnicornMatch({ show, onComplete }: { show: boolean; onComplete: () => void }) {
  const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number }>>([]);

  useEffect(() => {
    if (show) {
      // Generate sparkles
      const sparkleArray = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 300 - 150,
        y: Math.random() * 300 - 150,
      }));
      setSparkles(sparkleArray);

      // Auto-complete after animation
      const timer = setTimeout(() => {
        onComplete();
        setSparkles([]);
      }, 2500);

      return () => clearTimeout(timer);
    }
  }, [show, onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 pointer-events-none"
        >
          {/* Unicorn */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{ type: "spring", duration: 0.6 }}
            className="relative"
          >
            {/* Unicorn emoji/character */}
            <div className="text-[120px] filter drop-shadow-2xl">
              🦄
            </div>

            {/* Sparkles shooting from horn */}
            {sparkles.map((sparkle) => (
              <motion.div
                key={sparkle.id}
                initial={{ x: 0, y: -40, scale: 0, opacity: 1 }}
                animate={{
                  x: sparkle.x,
                  y: sparkle.y,
                  scale: [0, 1.5, 0],
                  opacity: [1, 1, 0],
                }}
                transition={{
                  duration: 1.2,
                  delay: Math.random() * 0.3,
                  ease: "easeOut",
                }}
                className="absolute top-0 left-1/2 -translate-x-1/2"
              >
                <span className="text-4xl">✨</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Match text */}
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ delay: 0.3 }}
            className="absolute bottom-1/4 text-center"
          >
            <h2 className="text-4xl font-bold text-white mb-2">It's a Match! 🎉</h2>
            <p className="text-white/80 text-lg">You found your one in a million opportunity</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
