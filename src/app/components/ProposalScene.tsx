import { motion, AnimatePresence } from "motion/react";
import { useState, useRef, useEffect, useCallback } from "react";
import confetti from "canvas-confetti";
import { Heart, Sparkles } from "lucide-react";

interface ProposalSceneProps {
  onYes: () => void;
}

const MAYBE_MESSAGES = [
  "Maybe?",
  "Really? :)",
  "Come on, Megan...",
  "You know you want to!",
  "Just say yes already!",
  "I'm not giving up!",
  "Pretty please?",
  "Megan...",
  "One word. Three letters. Say it!",
  "The button is right there...",
];

export const ProposalScene = ({ onYes }: ProposalSceneProps) => {
  const [tab, setTab] = useState<"story" | "question">("story");
  const [maybeCount, setMaybeCount] = useState(0);
  const [dodgePosition, setDodgePosition] = useState({ x: 0, y: 0 });

  const audio1Ref = useRef<HTMLAudioElement | null>(null);
  const audio2Ref = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    audio1Ref.current = new Audio("/audio/first_song.mp3");
    audio1Ref.current.volume = 0.5;
    audio1Ref.current.loop = true;

    audio2Ref.current = new Audio("/audio/second-song.mp3");
    audio2Ref.current.volume = 0;
    audio2Ref.current.loop = true;

    audio1Ref.current.play().catch(() => {});

    return () => {
      if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
      audio1Ref.current?.pause();
      audio2Ref.current?.pause();
      audio1Ref.current = null;
      audio2Ref.current = null;
    };
  }, []);

  const crossfadeToSong2 = useCallback(() => {
    const a1 = audio1Ref.current;
    const a2 = audio2Ref.current;
    if (!a1 || !a2) return;

    a2.volume = 0;
    a2.play().catch(() => {});

    const step = 0.05;
    const intervalMs = 50;
    fadeIntervalRef.current = window.setInterval(() => {
      if (a1.volume > step) {
        a1.volume = Math.max(0, a1.volume - step);
      } else {
        a1.volume = 0;
        a1.pause();
      }

      if (a2.volume < 0.5 - step) {
        a2.volume = Math.min(0.5, a2.volume + step);
      } else {
        a2.volume = 0.5;
        if (fadeIntervalRef.current) {
          clearInterval(fadeIntervalRef.current);
          fadeIntervalRef.current = null;
        }
      }
    }, intervalMs);
  }, []);

  const handleNext = () => {
    setTab("question");
    crossfadeToSong2();
  };

  const handleMaybeClick = () => {
    setMaybeCount((prev) => prev + 1);
    const maxDistance = 150;
    setDodgePosition({
      x: (Math.random() - 0.5) * maxDistance,
      y: (Math.random() - 0.5) * maxDistance,
    });
  };

  const handleYesClick = () => {
    audio2Ref.current?.pause();

    const duration = 3000;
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

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#fbbf24", "#f43f5e", "#ec4899", "#ffffff", "#fcd34d"],
    });

    setTimeout(onYes, 500);
  };

  const yesScale = 1 + maybeCount * 0.12;
  const currentMaybeMessage =
    MAYBE_MESSAGES[Math.min(maybeCount, MAYBE_MESSAGES.length - 1)];

  return (
    <div className="relative h-screen w-full overflow-hidden flex flex-col items-center justify-center text-center p-6">
      <div className="absolute inset-0 bg-black/20" />

      {maybeCount > 3 && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          <div className="w-[600px] h-[600px] bg-rose-500 rounded-full blur-[150px]" />
        </motion.div>
      )}

      <AnimatePresence mode="wait">
        {tab === "story" && (
          <motion.div
            key="story"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 max-w-xl space-y-8 bg-black/20 p-8 md:p-12 rounded-xl backdrop-blur-md border border-white/10"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1 }}
            >
              <h2 className="font-[Playfair_Display] text-3xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-rose-200 to-pink-200 mb-8">
                Our Story
              </h2>
              <p className="font-[Lato] text-lg md:text-xl text-stone-200 font-light leading-relaxed">
                We've known each other for four years now, but it's really been
                this past year, with all those late night conversations, that I
                truly got to know the incredible person you are.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1 }}
            >
              <motion.button
                onClick={handleNext}
                className="mt-4 px-10 py-3 bg-rose-900/40 text-rose-50 border border-rose-800/50 rounded-full hover:bg-rose-900/60 transition-all font-[Lato] tracking-widest text-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                NEXT
              </motion.button>
            </motion.div>
          </motion.div>
        )}

        {tab === "question" && (
          <motion.div
            key="question"
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative z-20 flex flex-col items-center"
          >
            <motion.div
              className="mb-8 inline-block"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="p-6 bg-gradient-to-br from-rose-500/30 to-purple-500/30 rounded-full border-2 border-rose-400/50 backdrop-blur-xl shadow-[0_0_40px_rgba(244,63,94,0.4)]">
                <Heart
                  className="text-rose-200"
                  size={60}
                  fill="currentColor"
                />
              </div>
            </motion.div>

            <div className="max-w-2xl mb-12 space-y-6">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="font-[Lato] text-lg md:text-xl text-stone-200 font-light leading-relaxed"
              >
                You have a way of making my day brighter, and I've come to value
                our connection more than I can say.
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="font-[Lato] text-lg md:text-xl text-stone-200 font-light leading-relaxed"
              >
                I want to make this official.
              </motion.p>
              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.5, duration: 1.2 }}
                className="font-[Playfair_Display] text-4xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-rose-200 to-pink-200 pt-4"
                style={{
                  textShadow: "0 0 30px rgba(244,63,94,0.4)",
                }}
              >
                Will you do me the honor of being my girlfriend?
              </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 4, duration: 1 }}
              className="flex flex-col items-center gap-6"
            >
              <motion.button
                onClick={handleYesClick}
                style={{ scale: yesScale }}
                whileHover={{ scale: yesScale * 1.08 }}
                whileTap={{ scale: yesScale * 0.92 }}
                className="relative group bg-gradient-to-r from-rose-600 to-pink-600 text-white font-[Playfair_Display] text-2xl md:text-3xl tracking-wider py-6 px-16 rounded-full shadow-[0_0_40px_rgba(244,63,94,0.6)] border-2 border-rose-400/50 hover:shadow-[0_0_60px_rgba(244,63,94,0.8)] transition-all overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  animate={{ x: ["-200%", "200%"] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <span className="relative z-10 flex items-center gap-3 justify-center">
                  Yes
                  <motion.div
                    animate={{
                      scale: [1, 1.3, 1],
                      rotate: [0, 20, 0],
                    }}
                    transition={{ duration: 0.6, repeat: Infinity }}
                  >
                    💖
                  </motion.div>
                </span>
              </motion.button>

              <motion.div
                animate={{ x: dodgePosition.x, y: dodgePosition.y }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
              >
                <motion.button
                  onMouseEnter={handleMaybeClick}
                  onClick={handleMaybeClick}
                  whileHover={{ scale: 0.95 }}
                  className="bg-gradient-to-br from-stone-800/80 to-stone-900/80 backdrop-blur-md text-stone-300 font-[Lato] py-3 px-8 rounded-full border border-stone-600/50 hover:border-stone-500 transition-all text-sm uppercase tracking-widest whitespace-nowrap shadow-lg"
                >
                  {currentMaybeMessage}
                </motion.button>
              </motion.div>

              {maybeCount > 2 && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-amber-200 text-sm italic mt-4"
                >
                  Psst... the Yes button is getting bigger 😉
                </motion.p>
              )}
            </motion.div>

            <div className="flex justify-center gap-4 mt-8">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.5, 1, 0.5],
                    rotate: [0, 180, 360],
                  }}
                  transition={{
                    duration: 2,
                    delay: i * 0.3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Sparkles className="text-amber-300" size={24} />
                </motion.div>
              ))}
            </div>

            {maybeCount > 5 && (
              <>
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={`heart-${i}`}
                    className="absolute text-rose-400/40 pointer-events-none"
                    style={{
                      left: `${10 + i * 15}%`,
                      top: `${70 + (i % 2) * 10}%`,
                    }}
                    animate={{
                      y: [-30, 30, -30],
                      scale: [1, 1.5, 1],
                      opacity: [0.3, 0.7, 0.3],
                    }}
                    transition={{
                      duration: 1.5 + i * 0.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Heart size={35} fill="currentColor" />
                  </motion.div>
                ))}
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
