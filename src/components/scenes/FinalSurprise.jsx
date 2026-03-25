import { useEffect } from "react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import { finalMessage } from "../../data/messages";
import GlowButton from "../ui/GlowButton";

function fireRomanticConfetti() {
  confetti({
    particleCount: 120,
    spread: 80,
    origin: { y: 0.65 },
    colors: ["#ff4d8d", "#ff85a2", "#ffd6e7", "#ffffff"],
  });
}

export default function FinalSurprise({ reveal }) {
  useEffect(() => {
    if (reveal) {
      fireRomanticConfetti();
    }
  }, [reveal]);

  return (
    <section id="final" className="relative flex min-h-screen min-h-[100svh] items-center justify-center px-4 py-16 sm:px-6 sm:py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-[min(92vw,860px)] rounded-3xl border border-white/20 bg-gradient-to-br from-rose-900/45 via-pink-900/30 to-red-900/40 p-7 text-center backdrop-blur-xl sm:p-10"
      >
        <p className="text-xs uppercase tracking-[0.22em] text-pink-200/80 sm:text-sm sm:tracking-[0.26em]">TE AMO CARI</p>
        <h2 className="display-font mt-4 text-3xl text-white sm:text-4xl md:text-6xl">
          No se hasta donde nos lleve esto.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-pink-50 sm:text-lg sm:leading-8">{finalMessage}</p>
        <p className="mx-auto mt-6 max-w-2xl text-sm text-pink-100 sm:text-base">
          Quiero que lo nuestro, sea lo que sea, empiece bonito.
        </p>
        <div className="mt-8">
          <GlowButton onClick={fireRomanticConfetti}>Lanzar corazones</GlowButton>
        </div>
      </motion.div>
    </section>
  );
}
