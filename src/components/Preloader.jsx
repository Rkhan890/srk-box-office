import { useEffect, useRef, useState } from "react";
import "./Preloader.css";

export default function Preloader({ onComplete }) {
  const [exiting, setExiting] = useState(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const exitDelay = reducedMotion ? 500 : 4600;
    const completeDelay = reducedMotion ? 850 : 5250;

    const exitTimer = setTimeout(() => {
      setExiting(true);
    }, exitDelay);

    const completeTimer = setTimeout(() => {
      document.body.style.overflow = previousOverflow;
      onCompleteRef.current?.();
    }, completeDelay);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div
      className={`legacy-intro ${exiting ? "legacy-intro-exit" : ""}`}
      role="status"
      aria-label="Preparing SRK Box Office Archive"
    >
      {/* =================================
          CINEMATIC BACKGROUND
      ================================= */}

      <div className="intro-bg" />
      <div className="intro-stars" />
      <div className="intro-grain" />
      <div className="intro-vignette" />

      {/* Light beams */}

      <div className="intro-beam intro-beam-left" />
      <div className="intro-beam intro-beam-right" />

      {/* =================================
          BRAND REVEAL
      ================================= */}

      <div className="intro-brand">
        <div className="intro-brand-mark">
          <span>SRK</span>
        </div>

        <div className="intro-brand-copy">
          <span className="intro-brand-name">
            SRK BOX OFFICE ARCHIVE
          </span>

          <span className="intro-brand-subtitle">
            THE DEFINITIVE LEGACY
          </span>
        </div>
      </div>

      {/* Top metadata */}

      <div className="intro-top-meta">
        <span>EST. FOREVER</span>
        <span>AN ICON. A LEGACY.</span>
      </div>

      {/* =================================
          CINEMATIC CHARACTER SCENE
      ================================= */}

      <div className="intro-stage">
        {/* Background light */}

        <div className="intro-stage-glow" />

        <div className="intro-stage-horizon" />

        <div className="intro-stage-floor" />

        {/* Young SRK */}

        <div className="intro-figure intro-young">
          <div className="intro-figure-light" />

          <div className="intro-image">
            <img
              src="/images/srk-young.png"
              alt="Young Shah Rukh Khan"
              fetchPriority="high"
            />
          </div>

          <div className="intro-name">
            <span className="intro-name-line" />
            <span>THE DREAMER</span>
          </div>
        </div>

        {/* The King */}

        <div className="intro-figure intro-king">
          <div className="intro-figure-light" />

          <div className="intro-image">
            <img
              src="/images/jawan.png"
              alt="Shah Rukh Khan, The King"
              fetchPriority="high"
            />
          </div>

          <div className="intro-name">
            <span className="intro-name-line" />
            <span>THE KING</span>
          </div>
        </div>

        {/* Center destiny moment */}

        <div className="intro-destiny">
          <div className="destiny-core" />

          <div className="destiny-ring destiny-ring-1" />
          <div className="destiny-ring destiny-ring-2" />
          <div className="destiny-ring destiny-ring-3" />

          <div className="destiny-cross">
            <span />
            <span />
          </div>

          <div className="destiny-pulse" />
        </div>

        {/* Cinematic light sweep */}

        <div className="intro-light-sweep" />

        {/* Film frame accents */}

        <div className="intro-frame intro-frame-left" />
        <div className="intro-frame intro-frame-right" />
      </div>

      {/* =================================
          TITLE REVEAL
      ================================= */}

      <div className="intro-title">
        <span className="intro-title-kicker">
          A JOURNEY BEYOND CINEMA
        </span>

        <h1>
          <span className="intro-title-first">
            THE DREAMER
          </span>

          <span className="intro-title-second">
            MET THE KING.
          </span>
        </h1>

        <div className="intro-title-ornament">
          <span />
          <i>✦</i>
          <span />
        </div>

        <p>
          ONE MAN. ONE LEGACY. COUNTLESS MEMORIES.
        </p>
      </div>

      {/* =================================
          LOADING
      ================================= */}

      <div className="intro-loading">
        <div className="intro-progress-track">
          <div className="intro-progress-bar" />
        </div>

        <div className="intro-loading-meta">
          <span>ENTERING THE LEGACY</span>

          <span className="intro-loading-number">
            SRK&nbsp; / &nbsp;001
          </span>
        </div>
      </div>

      {/* =================================
          FINAL CINEMATIC FLASH
      ================================= */}

      <div className="intro-final-flash" />
    </div>
  );
}