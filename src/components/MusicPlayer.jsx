
import { useEffect, useRef, useState } from "react";
import { Music2, Volume2, VolumeX } from "lucide-react";
import "./MusicPlayer.css";

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setPlaying(true);
      } catch (error) {
        console.error("Music playback failed:", error);
      }
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.muted = !audio.muted;
    setMuted(audio.muted);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => setPlaying(false);
    audio.addEventListener("ended", handleEnded);

    return () => audio.removeEventListener("ended", handleEnded);
  }, []);

  return (
    <div className="music-player">
      <audio
        ref={audioRef}
        src="/audio/intro.mp3"
        preload="none"
      />

      <button
        className={`music-btn ${playing ? "is-playing" : ""}`}
        onClick={toggleMusic}
        aria-label={playing ? "Pause music" : "Play music"}
      >
        <Music2 size={18} />
        <span>{playing ? "PAUSE MUSIC" : "PLAY MUSIC"}</span>
      </button>

      <button
        className="music-volume"
        onClick={toggleMute}
        aria-label={muted ? "Unmute music" : "Mute music"}
      >
        {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>
    </div>
  );
}
