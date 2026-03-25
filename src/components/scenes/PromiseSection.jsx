import { motion } from "framer-motion";
import { promiseLines } from "../../data/messages";
import GlassCard from "../ui/GlassCard";

export default function PromiseSection({ onSurprise, revealed }) {
  return (
    <section id="promise" className="mx-auto min-h-screen min-h-[100svh] w-[min(92vw,900px)] px-2 py-20 sm:px-0 sm:py-24">
      <div className="text-center">
        <h2 className="display-font text-3xl text-pink-100 sm:text-4xl md:text-5xl">Paso a paso</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-pink-100/80 sm:text-base">
          No quiero correr. Quiero cuidar esto y construirlo bonito, sin prisas.
        </p>
      </div>
      <div className="mt-10 space-y-4">
        {promiseLines.map((line, index) => (
          <motion.div
            key={line}
            initial={{ opacity: 0, x: index % 2 ? 25 : -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <GlassCard className="p-5 text-center text-lg text-pink-50 sm:text-xl">{line}</GlassCard>
          </motion.div>
        ))}
      </div>
      <div className="mt-10 text-center">
        <button
          onClick={onSurprise}
          className="rounded-full border border-pink-200/30 px-6 py-3 text-pink-100 transition hover:bg-pink-200/10"
        >
          {revealed ? "Sorpresa desbloqueada" : "Toca aqui si quieres saber algo mas"}
        </button>
      </div>

      {revealed ? (
        <motion.div
          initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-8 max-w-3xl"
        >
          <GlassCard className="p-6 text-center text-sm text-pink-50 sm:text-base">
            No quiero apresurar nada ni venderte promesas vacias. Me importas de verdad,
            quiero seguir conociendote bien y construir algo bonito, real y cuidado.
          </GlassCard>
        </motion.div>
      ) : null}
    </section>
  );
}
