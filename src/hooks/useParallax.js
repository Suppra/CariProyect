import { useEffect, useState } from "react";

export function useParallax(factor = 0.2) {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => setOffset(window.scrollY * factor);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [factor]);

  return offset;
}
