import { forwardRef } from "react";

const GlassCard = forwardRef(function GlassCard({ children, className = "" }, ref) {
  return (
    <div
      ref={ref}
      className={`rounded-3xl border border-white/15 bg-white/10 backdrop-blur-xl shadow-2xl ${className}`}
    >
      {children}
    </div>
  );
});

export default GlassCard;
