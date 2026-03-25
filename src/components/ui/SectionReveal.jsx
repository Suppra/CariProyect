import { motion } from "framer-motion";
import { useRevealOnScroll } from "../../hooks/useRevealOnScroll";

export default function SectionReveal({ children, className = "", ...props }) {
  const { ref, visible } = useRevealOnScroll();

  return (
    <motion.section
      ref={ref}
      {...props}
      className={className}
      initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
      animate={visible ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  );
}
