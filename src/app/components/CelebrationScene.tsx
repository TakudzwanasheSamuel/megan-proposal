import { motion } from "motion/react";
import { useEffect } from "react";
import confetti from "canvas-confetti";
import { Heart, Sparkles } from "lucide-react";

export const CelebrationScene = () => {
  useEffect(() => {
    const duration = 15 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#fbbf24", "#f43f5e", "#ec4899", "#fcd34d"],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#fbbf24", "#f43f5e", "#ec4899", "#fcd34d"],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();

    setTimeout(() => {
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ["#f43f5e", "#ec4899", "#fbbf24"],
        shapes: ["circle"],
        scalar: 1.2,
      });
    }, 300);
  }, []);

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden p-6 text-center">
      <div className="absolute inset-0 bg-black/25" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-rose-500/10 blur-[200px] rounded-full pointer-events-none" />

      <motion.div
        className="absolute top-1/3 left-1/4 w-[40vw] h-[40vw] bg-purple-500/10 blur-[150px] rounded-full pointer-events-none"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-10 max-w-2xl w-full"
      >
        <div className="flex justify-center gap-6 mb-6">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.4, 1, 0.4],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 3,
                delay: i * 0.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Sparkles className="text-amber-300" size={20} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="space-y-8 bg-black/20 backdrop-blur-xl p-10 rounded-2xl border border-white/10 shadow-[0_0_80px_rgba(0,0,0,0.3)]"
        >
          <motion.h1
            className="text-5xl md:text-6xl font-[Playfair_Display] text-white"
            animate={{
              textShadow: [
                "0 0 20px rgba(244,63,94,0.3)",
                "0 0 40px rgba(244,63,94,0.5)",
                "0 0 20px rgba(244,63,94,0.3)",
              ],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            I knew it.
          </motion.h1>

          <div className="flex items-center gap-4 justify-center py-4">
            <div className="h-px w-20 bg-gradient-to-r from-transparent via-rose-500/50 to-transparent" />
            <Heart
              className="text-rose-400"
              size={16}
              fill="currentColor"
            />
            <div className="h-px w-20 bg-gradient-to-r from-transparent via-rose-500/50 to-transparent" />
          </div>

          <div className="py-6 space-y-5">
            <p className="text-2xl md:text-3xl text-amber-50 font-[Lato] font-light leading-relaxed">
              You just made me the happiest guy.
            </p>

            <motion.p
              className="text-stone-300 text-sm tracking-[0.25em] uppercase font-light px-6 py-3 bg-white/5 rounded-full inline-block backdrop-blur-sm"
              whileHover={{ scale: 1.05 }}
            >
              Thank you for choosing me, Megan
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="pt-6 border-t border-white/5"
          >
            <p className="text-xl italic text-stone-400 font-[Playfair_Display] text-3xl">
              Always. — Taku
            </p>
          </motion.div>
        </motion.div>

        <div className="flex justify-center gap-6 mt-8">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={`bottom-${i}`}
              animate={{
                y: [-5, 5, -5],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 2,
                delay: i * 0.3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Sparkles className="text-rose-300" size={18} />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {[...Array(12)].map((_, i) => {
        const size = 20 + Math.random() * 40;
        const startX =
          Math.random() *
          (typeof window !== "undefined" ? window.innerWidth : 1000);
        const color = ["text-rose-500/20", "text-pink-500/20", "text-red-400/20"][
          Math.floor(Math.random() * 3)
        ];

        return (
          <motion.div
            key={i}
            className={`absolute ${color} pointer-events-none`}
            initial={{
              x: startX,
              y:
                typeof window !== "undefined"
                  ? window.innerHeight + 50
                  : 1000,
            }}
            animate={{
              y: -100,
              x: startX + (Math.random() - 0.5) * 100,
              rotate: [0, 360],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 12 + Math.random() * 8,
              repeat: Infinity,
              delay: i * 1.5,
              ease: "easeInOut",
            }}
          >
            <Heart size={size} fill="currentColor" />
          </motion.div>
        );
      })}
    </div>
  );
};
