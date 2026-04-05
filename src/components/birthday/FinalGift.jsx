import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { finalMessages } from "../../data/birthdayMessages";

export default function FinalGift({ onReveal }) {
  const [extraOpen, setExtraOpen] = useState(false);

  useEffect(() => {
    const launch = () => {
      confetti({
        particleCount: 80,
        spread: 130,
        origin: { y: 0.6 },
        colors: ["#ff9bd0", "#ff5d98", "#ffd6e7", "#ffeae8"],
      });
    };

    launch();
    const interval = setInterval(launch, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleReveal = () => {
    setExtraOpen(true);
    if (onReveal) onReveal();
  };

  return (
    <div className="birthday-final glass birthday-card">
      <motion.div
        className="final-copy"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <p className="birthday-finale-title">{finalMessages.heading}</p>
        <p className="birthday-finale-subtitle">{finalMessages.subtitle}</p>
        <p className="birthday-finale-close">{finalMessages.closing}</p>
        <button className="birthday-button" onClick={handleReveal}>
          {finalMessages.button}
        </button>
        {extraOpen && <p className="birthday-extra">{finalMessages.extra}</p>}
      </motion.div>
    </div>
  );
}
