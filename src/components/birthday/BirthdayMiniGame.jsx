import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { miniGame } from "../../data/birthdayMessages";

const createHeart = (id) => ({
  id,
  left: `${8 + Math.random() * 80}%`,
  top: `${10 + Math.random() * 70}%`,
  size: 3.1 + Math.random() * 1.4,
  drift: Math.random() * 10 - 5,
  beat: 1 + Math.random() * 0.16,
});

export default function BirthdayMiniGame({ onComplete }) {
  const initialHearts = useMemo(() => Array.from({ length: 6 }, (_, index) => createHeart(index)), []);
  const [hearts, setHearts] = useState(initialHearts);
  const [caught, setCaught] = useState(0);
  const [nextId, setNextId] = useState(6);

  const handleCatch = (id) => {
    setHearts((prev) => prev.filter((heart) => heart.id !== id));
    setCaught((prev) => prev + 1);
    setNextId((prevId) => {
      const next = prevId + 1;
      if (caught + 1 < 5) {
        setHearts((current) => [...current, createHeart(next)]);
      }
      return next;
    });
  };

  const gameCompleted = caught >= 5;

  const remainingCount = hearts.length;
  const showHint = !gameCompleted && remainingCount < 3;

  return (
    <div className="birthday-game birthday-card glass">
      <div className="birthday-game-header">
        <p className="birthday-section-label">{miniGame.title}</p>
        <div className="game-stats">
          <p className="birthday-progress">{miniGame.progress}: {caught}/5</p>
          {showHint && <span className="game-hint">{miniGame.hint}</span>}
        </div>
      </div>

      <div className="game-arena">
        <div className="heart-field" />
        <AnimatePresence>
          {hearts.map((heart) => (
            <motion.button
              key={heart.id}
              type="button"
              className="heart-button"
              style={{ left: heart.left, top: heart.top, fontSize: `${heart.size}rem` }}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, x: [0, heart.drift, 0], scale: [1, heart.beat, 1] }}
              exit={{ opacity: 0, scale: 1.5, rotate: 15, transition: { duration: 0.35, ease: "easeOut" } }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.92 }}
              transition={{ duration: 1.6, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }}
              onClick={() => handleCatch(heart.id)}
            >
              ❤️
            </motion.button>
          ))}
        </AnimatePresence>

        {gameCompleted && (
          <div className="game-complete glass">
            <p className="birthday-success">{miniGame.success}</p>
            <button className="birthday-button" onClick={onComplete}>
              Seguir
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
