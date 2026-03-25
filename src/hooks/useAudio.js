import { useEffect, useMemo, useState } from "react";
import { Howl } from "howler";

export function useAudio(src) {
  const [isPlaying, setIsPlaying] = useState(false);

  const sound = useMemo(
    () =>
      new Howl({
        src: [src],
        loop: true,
        volume: 0.35,
        html5: true,
      }),
    [src]
  );

  useEffect(() => {
    return () => sound.unload();
  }, [sound]);

  const toggle = () => {
    if (isPlaying) {
      sound.pause();
      setIsPlaying(false);
      return;
    }
    sound.play();
    setIsPlaying(true);
  };

  return { isPlaying, toggle };
}
