import { useEffect, useState } from "react";
import IntroLoader from "../components/scenes/IntroLoader";
import WelcomeGate from "../components/scenes/WelcomeGate";
import WhyHerSection from "../components/scenes/WhyHerSection";
import LetterSection from "../components/scenes/LetterSection";
import PromiseSection from "../components/scenes/PromiseSection";
import FinalSurprise from "../components/scenes/FinalSurprise";
import AppShell from "../components/layout/AppShell";
import ProgressDots from "../components/layout/ProgressDots";
import MusicToggle from "../components/ui/MusicToggle";
import { useAudio } from "../hooks/useAudio";

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [entered, setEntered] = useState(false);
  const [finalReveal, setFinalReveal] = useState(false);
  const [secretName, setSecretName] = useState("");
  const [gateUnlocked, setGateUnlocked] = useState(false);
  const [activeId, setActiveId] = useState("gate");
  const { isPlaying, toggle } = useAudio("/audio/romantic.mp3");

  useEffect(() => {
    if (!entered) {
      setActiveId("gate");
      return;
    }

    const ids = ["why", "letter", "promise", "final"];
    const nodes = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { threshold: [0.25, 0.5, 0.75], rootMargin: "-10% 0px -25% 0px" }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [entered]);

  const handleSurprise = () => {
    setFinalReveal(true);
  };

  const handleNavigate = (id) => {
    if (!entered && id !== "gate") return;
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (!loaded) {
    return <IntroLoader onDone={() => setLoaded(true)} />;
  }

  return (
    <AppShell>
      <ProgressDots activeId={activeId} onNavigate={handleNavigate} />
      <div className="fixed left-3 z-40 sm:left-4" style={{ top: "calc(env(safe-area-inset-top) + 0.75rem)" }}>
        <MusicToggle isPlaying={isPlaying} onToggle={toggle} />
      </div>

      {!entered && !gateUnlocked ? (
        <section className="flex min-h-screen min-h-[100svh] items-center justify-center px-4 sm:px-6">
          <div className="glass w-[min(92vw,560px)] rounded-3xl p-8 text-center">
            <h2 className="display-font text-3xl text-pink-100">Modo secreto</h2>
            <p className="mt-2 text-pink-100/80">Escribe tu nombre para continuar</p>
            <input
              value={secretName}
              onChange={(e) => setSecretName(e.target.value)}
              placeholder="Cari"
              className="mt-5 w-full rounded-xl border border-pink-200/20 bg-black/20 px-4 py-3 text-center text-base outline-none"
            />
            <button
              onClick={() => setGateUnlocked(secretName.trim().toLowerCase() === "cari")}
              className="mt-4 min-h-[44px] rounded-xl border border-pink-200/30 px-5 py-2"
            >
              Validar
            </button>
          </div>
        </section>
      ) : null}

      {!entered && gateUnlocked ? <WelcomeGate onEnter={() => setEntered(true)} /> : null}

      {entered ? (
        <>
          <WhyHerSection />
          <LetterSection />
          <PromiseSection onSurprise={handleSurprise} revealed={finalReveal} />
          <FinalSurprise reveal={finalReveal} />
        </>
      ) : null}
    </AppShell>
  );
}
