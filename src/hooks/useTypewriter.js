import { useEffect, useState } from "react";

export function useTypewriter(text, speed = 20) {
  const [value, setValue] = useState("");

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      setValue(text.slice(0, index + 1));
      index += 1;
      if (index >= text.length) {
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  return value;
}
