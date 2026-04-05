import { useEffect, useState } from "react";
import { TypeAnimation } from "react-type-animation";
import { letterMessages } from "../../data/birthdayMessages";

export default function BirthdayLetter({ onOpenComplete }) {
  const [opened, setOpened] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!opened) return;
    const timer = setTimeout(() => {
      setRevealed(true);
      if (onOpenComplete) {
        onOpenComplete();
      }
    }, 2200);

    return () => clearTimeout(timer);
  }, [opened, onOpenComplete]);

  return (
    <div className="birthday-letter glass birthday-card">
      <div className="birthday-section-label">{letterMessages.title}</div>
      <div className="letter-shell">
        {!opened ? (
          <button className="birthday-button" onClick={() => setOpened(true)}>
            {letterMessages.button}
          </button>
        ) : (
          <div className="letter-content">
            <TypeAnimation
              sequence={[letterMessages.content, 80]}
              wrapper="p"
              cursor={true}
              speed={40}
              repeat={0}
              style={{ whiteSpace: "pre-wrap" }}
            />
          </div>
        )}
      </div>
      {revealed && <p className="birthday-help">La carta está abierta. Tómate tu tiempo para leerla.</p>}
    </div>
  );
}
