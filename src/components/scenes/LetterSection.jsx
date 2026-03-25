import { useEffect, useRef, useState } from "react";
import GlassCard from "../ui/GlassCard";
import GlowButton from "../ui/GlowButton";
import TypewriterText from "../ui/TypewriterText";
import { letterText } from "../../data/messages";

export default function LetterSection() {
  const [unlocked, setUnlocked] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    if (unlocked) {
      cardRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [unlocked]);

  return (
    <section id="letter" className="mx-auto min-h-screen min-h-[100svh] w-[min(92vw,940px)] px-2 py-20 sm:px-0 sm:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="display-font text-3xl text-pink-100 sm:text-4xl md:text-5xl">Carta interactiva</h2>
        <p className="mt-3 text-sm text-pink-100/80 sm:text-base">No aparece de una vez. Se desbloquea para ti.</p>
      </div>

      <div className="mt-8 flex justify-center">
        {!unlocked ? (
          <GlowButton onClick={() => setUnlocked(true)}>Desbloquear carta</GlowButton>
        ) : (
          <p className="rounded-full border border-pink-200/25 bg-pink-300/10 px-4 py-2 text-sm text-pink-100">
            Carta desbloqueada
          </p>
        )}
      </div>

      {unlocked ? (
        <GlassCard ref={cardRef} className="mx-auto mt-8 max-w-3xl p-6 sm:p-8">
          <TypewriterText
            text={letterText}
            speed={14}
            className="whitespace-pre-line text-sm leading-7 text-pink-50 sm:text-base sm:leading-8"
          />
        </GlassCard>
      ) : null}
    </section>
  );
}
