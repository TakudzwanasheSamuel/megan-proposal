import { motion } from "motion/react";

interface LandingSceneProps {
  onContinue: () => void;
}

export const LandingScene = ({ onContinue }: LandingSceneProps) => {
  return (
    <div className="relative h-screen w-full overflow-hidden flex flex-col items-center justify-center text-center">
      <div className="relative z-10 p-8 space-y-8 max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="space-y-6"
        >
          <motion.h1
            className="font-[Playfair_Display] text-4xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-rose-200 to-pink-200 tracking-wide leading-tight"
            animate={{
              textShadow: [
                "0 0 20px rgba(251,191,36,0.3)",
                "0 0 30px rgba(244,63,94,0.4)",
                "0 0 20px rgba(251,191,36,0.3)",
              ],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            Everything changed for us when...?
          </motion.h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1.5 }}
        >
          <motion.button
            onClick={onContinue}
            className="mt-8 px-10 py-4 bg-gradient-to-r from-rose-500/30 to-purple-500/30 text-white border-2 border-white/40 rounded-full backdrop-blur-xl font-[Lato] tracking-widest text-sm shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_48px_rgba(236,72,153,0.5)]"
            whileHover={{
              scale: 1.05,
              borderColor: "rgba(255,255,255,0.6)",
            }}
            whileTap={{ scale: 0.97 }}
          >
            FIND OUT
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};
