import { TypeAnimation } from "react-type-animation";
import { useTypewriter } from "../../hooks/useTypewriter";

export default function TypewriterText({ sequence, text, speed = 24, className = "" }) {
  const typedText = useTypewriter(text ?? "", speed);

  if (text) {
    return <p className={className}>{typedText}</p>;
  }

  return (
    <TypeAnimation
      sequence={sequence}
      wrapper="p"
      speed={55}
      repeat={0}
      cursor
      className={className}
    />
  );
}
