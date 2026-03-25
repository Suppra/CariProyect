import { motion } from "framer-motion";
import FloatingHearts from "../ui/FloatingHearts";
import ParticleBackground from "../ui/ParticleBackground";
import GlowButton from "../ui/GlowButton";
import GlassCard from "../ui/GlassCard";

export default function WelcomeGate({ onEnter }) {
  return (
    <section id="gate" className="relative flex min-h-screen min-h-[100svh] items-center justify-center px-4 py-12 sm:px-6">
      <ParticleBackground />
      <FloatingHearts />
      <GlassCard className="relative z-10 w-[min(92vw,720px)] p-7 text-center sm:p-10">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-xs uppercase tracking-[0.24em] text-pink-200/80 sm:text-sm sm:tracking-[0.28em]"
        >
          Esto no es una pagina cualquiera
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          className="display-font mt-4 text-5xl leading-none text-white sm:mt-5 sm:text-6xl md:text-8xl"
        >
          Cari
        </motion.h1>
        <p className="mx-auto mt-5 max-w-lg text-sm text-pink-100/90 sm:mt-6 sm:text-base">
          Es algo que hice pensando en ti, con calma, con intencion y con ganas de que te saque una sonrisa.
        </p>
        <div className="mt-7 sm:mt-8">
          <GlowButton onClick={onEnter}>Entrar</GlowButton>
        </div>
      </GlassCard>
    </section>
  );
}
