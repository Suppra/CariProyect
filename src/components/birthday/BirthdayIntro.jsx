import { motion } from "framer-motion";
import { introTexts } from "../../data/birthdayMessages";

export default function BirthdayIntro({ onContinue }) {
  return (
    <section className="birthday-intro glass birthday-card">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="birthday-intro-inner"
      >
        <p className="birthday-tagline">{introTexts.pre}</p>
        <h1 className="birthday-title">{introTexts.line}</h1>
        <p className="birthday-name glow-text">{introTexts.name}</p>
        <button className="birthday-button" onClick={onContinue}>
          {introTexts.button}
        </button>
      </motion.div>
    </section>
  );
}
