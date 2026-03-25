import { motion } from "framer-motion";
import { qualities } from "../../data/messages";
import GlassCard from "../ui/GlassCard";
import SectionReveal from "../ui/SectionReveal";

export default function WhyHerSection() {
  return (
    <SectionReveal id="why" className="mx-auto min-h-screen min-h-[100svh] w-[min(92vw,920px)] py-24">
      <h2 className="display-font text-center text-4xl text-pink-100 md:text-5xl">Constelacion de razones</h2>
      <p className="mx-auto mt-4 max-w-xl text-center text-pink-100/80">
        Hay personas que llegan y ya. Y hay personas que llegan y cambian el color de los dias.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {qualities.map((line, index) => (
          <motion.div
            key={line}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
          >
            <GlassCard className="p-6 text-pink-50">{line}</GlassCard>
          </motion.div>
        ))}
      </div>
    </SectionReveal>
  );
}
