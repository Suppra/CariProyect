import { timeline } from "../../data/timeline";

export default function ProgressDots({ activeId, onNavigate }) {
  return (
    <aside className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 lg:block">
      <div className="absolute left-1 top-1 h-[calc(100%-8px)] w-px bg-white/15" aria-hidden="true" />
      <ul className="relative space-y-3">
        {timeline.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => onNavigate?.(item.id)}
              className="group flex items-center gap-2 text-xs text-white/60"
            >
              <span
                className={`h-2 w-2 rounded-full transition-all ${
                  activeId === item.id
                    ? "w-6 bg-pink-300 shadow-[0_0_12px_rgba(244,114,182,0.8)] pulse-glow"
                    : "bg-white/40"
                }`}
              />
              <span className="opacity-0 transition-opacity group-hover:opacity-100">{item.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
