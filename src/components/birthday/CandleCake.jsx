import { useState } from "react";
import { motion } from "framer-motion";
import { candleMessages } from "../../data/birthdayMessages";

export default function CandleCake({ onComplete }) {
  const [litCandles, setLitCandles] = useState(Array(5).fill(true));
  const offCount = litCandles.filter((isLit) => !isLit).length;
  const complete = offCount === 5;

  const handleBlow = (index) => {
    if (!litCandles[index]) return;
    setLitCandles((prev) => prev.map((isLit, idx) => (idx === index ? false : isLit)));
  };

  return (
    <div className="birthday-cake glass birthday-card">
      <div className="birthday-section-label">{candleMessages.title}</div>
      <div className="cake-frame">
        <div className="cake-layer cake-layer-top" />
        <div className="cake-layer cake-layer-bottom" />
        <div className="cake-icing" />
        <div className="cake-candles">
          {litCandles.map((isLit, index) => (
            <button
              key={index}
              type="button"
              className={`cake-candle ${isLit ? "lit" : "out"}`}
              onClick={() => handleBlow(index)}
            >
              <span className="candle-stick" />
              <span className="candle-flame" />
            </button>
          ))}
        </div>
      </div>
      <div className="birthday-progress">
        {candleMessages.progress}: {offCount}/5
      </div>
      {complete ? (
        <div className="cake-complete">
          <p>{candleMessages.done}</p>
          <button className="birthday-button" onClick={onComplete}>
            {candleMessages.button}
          </button>
        </div>
      ) : (
        <p className="birthday-help">Haz clic en cada vela hasta apagarlas todas.</p>
      )}
    </div>
  );
}
