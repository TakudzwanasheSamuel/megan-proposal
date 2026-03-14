import { motion, AnimatePresence } from "motion/react";
import { Star, Heart, Flower, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

type ElementType = "heart" | "star" | "flower";

interface FloatingElement {
  id: number;
  x: number;
  y: number;
  duration: number;
  delay: number;
  scale: number;
  opacity: number;
  type: ElementType;
  rotation: number;
}

interface Sparkle {
  id: number;
  x: number;
  y: number;
}

interface ParticleTrail {
  id: number;
  x: number;
  y: number;
  color: string;
}

interface CursorHeart {
  id: number;
  x: number;
  y: number;
}

export const FloatingBackground = () => {
  const [elements, setElements] = useState<FloatingElement[]>([]);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const [particleTrail, setParticleTrail] = useState<ParticleTrail[]>([]);
  const [cursorHearts, setCursorHearts] = useState<CursorHeart[]>([]);

  useEffect(() => {
    const handleWindowMouseMove = (e: MouseEvent) => {
      if (Math.random() > 0.6) {
        const newHeart = {
          id: Date.now() + Math.random(),
          x: e.clientX,
          y: e.clientY,
        };
        setCursorHearts((prev) => [...prev.slice(-25), newHeart]);
        setTimeout(() => {
          setCursorHearts((prev) => prev.filter((h) => h.id !== newHeart.id));
        }, 1500);
      }

      if (Math.random() > 0.8) {
        const newSparkle = {
          id: Date.now() + Math.random(),
          x: e.clientX,
          y: e.clientY,
        };
        setSparkles((prev) => [...prev.slice(-15), newSparkle]);
        setTimeout(() => {
          setSparkles((prev) => prev.filter((s) => s.id !== newSparkle.id));
        }, 1200);
      }

      if (Math.random() > 0.85) {
        const colors = [
          "#fbbf24",
          "#f43f5e",
          "#ec4899",
          "#a855f7",
          "#3b82f6",
        ];
        const newParticle = {
          id: Date.now() + Math.random(),
          x: e.clientX,
          y: e.clientY,
          color: colors[Math.floor(Math.random() * colors.length)],
        };
        setParticleTrail((prev) => [...prev.slice(-20), newParticle]);
        setTimeout(() => {
          setParticleTrail((prev) =>
            prev.filter((p) => p.id !== newParticle.id)
          );
        }, 800);
      }
    };

    window.addEventListener("mousemove", handleWindowMouseMove);

    const types: ElementType[] = ["heart", "star", "flower"];
    const weights = [0.45, 0.35, 0.2];

    const newElements = Array.from({ length: 35 }).map((_, i) => {
      let random = Math.random();
      let type: ElementType = "heart";

      for (let j = 0; j < weights.length; j++) {
        if (random < weights[j]) {
          type = types[j];
          break;
        }
        random -= weights[j];
      }

      return {
        id: i,
        x: Math.random() * 100,
        y: 100 + Math.random() * 20,
        duration: 15 + Math.random() * 25,
        delay: Math.random() * 15,
        scale: 0.6 + Math.random() * 0.8,
        opacity: 0.2 + Math.random() * 0.5,
        type,
        rotation: Math.random() * 360,
      };
    });
    setElements(newElements);

    return () => {
      window.removeEventListener("mousemove", handleWindowMouseMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Animated Gradient Background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-purple-950 via-rose-950 to-slate-950"
        animate={{
          background: [
            "linear-gradient(to bottom right, #4c1d95, #881337, #0f172a)",
            "linear-gradient(to bottom right, #581c87, #9f1239, #1e293b)",
            "linear-gradient(to bottom right, #4c1d95, #881337, #0f172a)",
          ],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute inset-0 opacity-40"
        animate={{
          background: [
            "radial-gradient(circle at 20% 30%, rgba(236,72,153,0.3) 0%, transparent 50%)",
            "radial-gradient(circle at 80% 70%, rgba(168,85,247,0.3) 0%, transparent 50%)",
            "radial-gradient(circle at 20% 30%, rgba(236,72,153,0.3) 0%, transparent 50%)",
          ],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Floating Elements */}
      {elements.map((el) => (
        <motion.div
          key={el.id}
          className="absolute pointer-events-none select-none will-change-transform"
          initial={{
            x: `${el.x}vw`,
            y: `${el.y}vh`,
            opacity: 0,
            rotate: el.rotation,
            scale: el.scale * 0.5,
          }}
          animate={{
            y: [`${el.y}vh`, `${el.y - 120}vh`],
            x: [
              `${el.x}vw`,
              `${el.x + Math.sin(el.id) * 8}vw`,
              `${el.x + Math.cos(el.id) * 8}vw`,
              `${el.x}vw`,
            ],
            opacity: [0, el.opacity, el.opacity, 0],
            rotate: [el.rotation, el.rotation + 180, el.rotation + 360],
            scale: [el.scale * 0.5, el.scale, el.scale * 1.2, el.scale * 0.5],
          }}
          transition={{
            duration: el.duration,
            repeat: Infinity,
            delay: el.delay,
            ease: "easeInOut",
          }}
        >
          <div
            className={`
              relative
              ${el.type === "heart" ? "text-rose-400" : ""}
              ${el.type === "star" ? "text-amber-300" : ""}
              ${el.type === "flower" ? "text-pink-300" : ""}
              text-2xl md:text-4xl
            `}
            style={{
              filter: `drop-shadow(0 0 ${8 + el.scale * 10}px currentColor) brightness(1.2)`,
            }}
          >
            {el.type === "heart" && (
              <Heart fill="currentColor" strokeWidth={0} />
            )}
            {el.type === "star" && (
              <Star fill="currentColor" strokeWidth={0} />
            )}
            {el.type === "flower" && (
              <Flower fill="currentColor" strokeWidth={1} />
            )}
          </div>
        </motion.div>
      ))}

      {/* Cursor Hearts Trail */}
      <AnimatePresence>
        {cursorHearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ opacity: 1, scale: 0.5, rotate: 0 }}
            animate={{
              opacity: 0,
              scale: [0.5, 1.5, 0],
              rotate: [0, 15, -15, 0],
              y: -50,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute pointer-events-none"
            style={{
              left: heart.x - 16,
              top: heart.y - 16,
            }}
          >
            <Heart
              size={32}
              fill="#f43f5e"
              className="text-rose-500 drop-shadow-[0_0_12px_rgba(244,63,94,0.8)]"
              strokeWidth={0}
            />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Sparkles on Hover */}
      <AnimatePresence>
        {sparkles.map((sparkle) => (
          <motion.div
            key={sparkle.id}
            initial={{ opacity: 1, scale: 0, rotate: 0 }}
            animate={{
              opacity: [1, 0.8, 0],
              scale: [0, 1.5, 2],
              rotate: 360,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute pointer-events-none"
            style={{
              left: sparkle.x - 12,
              top: sparkle.y - 12,
            }}
          >
            <Sparkles
              size={24}
              className="text-yellow-300 drop-shadow-[0_0_8px_rgba(253,224,71,0.8)]"
            />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Particle Trail */}
      <AnimatePresence>
        {particleTrail.map((particle) => (
          <motion.div
            key={particle.id}
            initial={{ opacity: 0.8, scale: 1 }}
            animate={{
              opacity: 0,
              scale: 0,
              y: -20,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute pointer-events-none rounded-full"
            style={{
              left: particle.x - 4,
              top: particle.y - 4,
              width: "8px",
              height: "8px",
              backgroundColor: particle.color,
              boxShadow: `0 0 12px ${particle.color}`,
            }}
          />
        ))}
      </AnimatePresence>

      {/* Atmospheric Glows */}
      <motion.div
        className="absolute w-[60vw] h-[60vw] bg-rose-500/10 blur-[150px] rounded-full pointer-events-none"
        animate={{
          top: ["0%", "10%", "0%"],
          left: ["0%", "5%", "0%"],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute w-[60vw] h-[60vw] bg-purple-500/10 blur-[150px] rounded-full pointer-events-none"
        animate={{
          bottom: ["0%", "10%", "0%"],
          right: ["0%", "5%", "0%"],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] bg-amber-500/5 blur-[180px] rounded-full pointer-events-none"
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Shooting Stars */}
      {[...Array(8)].map((_, i) => {
        const fromRight = i % 2 === 0;
        const startX =
          fromRight
            ? 100 + Math.random() * 20
            : -20 + Math.random() * 20;
        const endX =
          fromRight
            ? -20 + Math.random() * 20
            : 100 + Math.random() * 20;

        return (
          <motion.div
            key={`shooting-star-${i}`}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              boxShadow:
                "0 0 10px 2px rgba(255,255,255,0.8), 0 0 20px 4px rgba(255,255,255,0.4)",
            }}
            initial={{
              top: `${Math.random() * 40}%`,
              left: `${startX}%`,
              opacity: 0,
            }}
            animate={{
              top: `${60 + Math.random() * 40}%`,
              left: `${endX}%`,
              opacity: [0, 1, 1, 0],
              scale: [0, 1, 1, 0],
            }}
            transition={{
              duration: 1.5 + Math.random() * 1.5,
              delay: i * 3 + Math.random() * 3,
              repeat: Infinity,
              repeatDelay: 8 + Math.random() * 7,
              ease: "easeInOut",
            }}
          >
            <div
              className="absolute w-24 h-0.5 bg-gradient-to-r from-white to-transparent origin-left"
              style={{
                transform: fromRight ? "rotate(-45deg)" : "rotate(45deg)",
              }}
            />
          </motion.div>
        );
      })}

      {/* Twinkling Stars */}
      {[...Array(80)].map((_, i) => (
        <motion.div
          key={`twinkle-${i}`}
          className="absolute rounded-full bg-white"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            width: `${1 + Math.random() * 2}px`,
            height: `${1 + Math.random() * 2}px`,
          }}
          animate={{
            opacity: [0.1, 1, 0.1],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 1.5 + Math.random() * 2.5,
            delay: Math.random() * 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};
