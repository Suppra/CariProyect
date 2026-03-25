export default function GlowButton({ children, onClick, className = "", type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`rounded-2xl px-5 py-2.5 text-sm font-semibold text-white sm:px-6 sm:py-3 sm:text-base
      bg-gradient-to-r from-pink-500 via-rose-500 to-red-500
      shadow-[0_0_24px_rgba(244,114,182,0.38)] hover:scale-[1.03] hover:shadow-[0_0_34px_rgba(244,114,182,0.56)]
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-200/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a0a1d]
      transition-all duration-500 ${className}`}
    >
      {children}
    </button>
  );
}
