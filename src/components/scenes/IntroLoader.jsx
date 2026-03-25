import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { introMessages } from "../../data/messages";

export default function IntroLoader({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(prev + 4, 100);
        if (next % 33 === 0) {
          setStep((s) => Math.min(s + 1, introMessages.length - 1));
        }
        if (next === 100) {
          clearInterval(timer);
          setTimeout(onDone, 450);
        }
        return next;
      });
    }, 100);

    return () => clearInterval(timer);
  }, [onDone]);

  return (
    <AnimatePresence>
      <motion.section
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a030a]"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="w-[min(92vw,520px)] rounded-3xl border border-white/15 bg-white/10 p-8 text-center backdrop-blur-xl">
          <h1 className="display-font text-3xl text-pink-200">Cargando algo hecho con carino...</h1>
          <p className="mt-3 text-sm text-pink-100/90">{introMessages[step]}</p>
          <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-pink-400 via-rose-400 to-red-400"
              animate={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-white/70">Preparando sorpresa para Cari: {progress}%</p>
        </div>
      </motion.section>
    </AnimatePresence>
  );
}
