import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FloatingBackground } from "@/app/components/FloatingBackground";
import { LandingScene } from "@/app/components/LandingScene";
import { ProposalScene } from "@/app/components/ProposalScene";
import { CelebrationScene } from "@/app/components/CelebrationScene";

type Step = "landing" | "proposal" | "celebration";

export default function App() {
  const [step, setStep] = useState<Step>("landing");

  const fadeProps = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: 1 },
  };

  const renderStep = () => {
    switch (step) {
      case "landing":
        return (
          <motion.div key="landing" {...fadeProps} className="absolute inset-0 w-full h-full">
            <LandingScene onContinue={() => setStep("proposal")} />
          </motion.div>
        );
      case "proposal":
        return (
          <motion.div key="proposal" {...fadeProps} className="absolute inset-0 w-full h-full">
            <ProposalScene onYes={() => setStep("celebration")} />
          </motion.div>
        );
      case "celebration":
        return (
          <motion.div key="celebration" {...fadeProps} className="absolute inset-0 w-full h-full">
            <CelebrationScene />
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-black font-[Lato] overflow-hidden relative text-stone-200">
      <FloatingBackground />
      <AnimatePresence mode="wait">{renderStep()}</AnimatePresence>
    </div>
  );
}
