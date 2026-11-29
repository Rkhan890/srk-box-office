
import { useEffect, useRef, useState } from "react";
import "./Preloader.css";

export default function Preloader({ onComplete }) {
  const [exiting, setExiting] = useState(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const exitTimer = setTimeout(() => {
      setExiting(true);
    }, 5200);

    const completeTimer = setTimeout(() => {
      document.body.style.overflow = "";
      onCompleteRef.current?.();
    }, 5900);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div className={`journey-loader ${exiting ? "loader-exit" : ""}`}>
      <div className="loader-grain" />

      <div className="loader-topline">
        <span>SRK BOX OFFICE ARCHIVE</span>
        <span>THE LEGACY · EST. FOREVER</span>
      </div>

      <div className="journey-scene">
        <div className="scene-glow" />

        <div className="journey-character young-character">
          <img src="/images/srk-young.png" alt="Young Shah Rukh Khan" />
          <span className="character-label">THE DREAMER</span>
        </div>

        <div className="journey-character king-character">
          <img src="/images/jawan.png" alt="Shah Rukh Khan" />
          <span className="character-label">THE KING</span>
        </div>

        <div className="handshake-flash" />
        <div className="handshake-ring" />
      </div>

      <div className="journey-title">
        <span className="journey-eyebrow">A JOURNEY BEYOND CINEMA</span>
        <h1>
          THE DREAMER
          <span>MET THE KING.</span>
        </h1>
        <p>ONE MAN. ONE LEGACY. COUNTLESS MEMORIES.</p>
      </div>

      <div className="loader-bottom">
        <div className="loader-progress">
          <div className="loader-progress-fill" />
        </div>
        <div className="loader-bottom-text">
          <span>PREPARING THE LEGACY</span>
          <span>SRK — 001</span>
        </div>
      </div>
    </div>
  );
}
