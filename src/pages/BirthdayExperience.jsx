import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AppShell from "../components/layout/AppShell";
import BirthdayIntro from "../components/birthday/BirthdayIntro";
import NeonName from "../components/birthday/NeonName";
import BirthdayMiniGame from "../components/birthday/BirthdayMiniGame";
import CandleCake from "../components/birthday/CandleCake";
import BirthdayLetter from "../components/birthday/BirthdayLetter";
import FinalGift from "../components/birthday/FinalGift";
import "../styles/birthday.css";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

export default function BirthdayExperience() {
  const [introCompleted, setIntroCompleted] = useState(false);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [candlesCompleted, setCandlesCompleted] = useState(false);
  const [letterOpened, setLetterOpened] = useState(false);
  const [finalUnlocked, setFinalUnlocked] = useState(false);

  return (
    <AppShell>
      <div className="birthday-shell">
        <div className="birthday-hero-overlay" aria-hidden="true" />
        <div className="birthday-sparkles" aria-hidden="true" />
        <div className="birthday-content">
          <motion.div
            className="birthday-flow"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <AnimatePresence mode="wait">
              {!introCompleted && (
                <motion.div
                  key="intro"
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={fadeUp}
                  transition={{ duration: 0.7 }}
                >
                  <BirthdayIntro onContinue={() => setIntroCompleted(true)} />
                </motion.div>
              )}

              {introCompleted && (
                <motion.div
                  key="name"
                  initial="hidden"
                  animate="visible"
                  variants={fadeUp}
                  transition={{ duration: 0.7, delay: 0.1 }}
                >
                  <NeonName />
                </motion.div>
              )}

              {introCompleted && (
                <motion.section
                  className="birthday-section"
                  key="game"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                >
                  <BirthdayMiniGame onComplete={() => setGameCompleted(true)} />
                </motion.section>
              )}

              {gameCompleted && (
                <motion.section
                  className="birthday-section"
                  key="cake"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                >
                  <CandleCake onComplete={() => setCandlesCompleted(true)} />
                </motion.section>
              )}

              {candlesCompleted && (
                <motion.section
                  className="birthday-section"
                  key="letter"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                >
                  <BirthdayLetter onOpenComplete={() => setLetterOpened(true)} />
                </motion.section>
              )}

              {letterOpened && (
                <motion.section
                  className="birthday-section"
                  key="final"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                >
                  <FinalGift onReveal={() => setFinalUnlocked(true)} />
                </motion.section>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </AppShell>
  );
}
