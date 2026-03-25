import { Music2, Pause } from "lucide-react";
import GlowButton from "./GlowButton";

export default function MusicToggle({ isPlaying, onToggle }) {
  return (
    <GlowButton onClick={onToggle} className="min-h-[44px] text-sm px-4 py-2">
      <span className="inline-flex items-center gap-2">
        {isPlaying ? <Pause size={16} /> : <Music2 size={16} />}
        {isPlaying ? "Pausar musica" : "Activar musica"}
      </span>
    </GlowButton>
  );
}
