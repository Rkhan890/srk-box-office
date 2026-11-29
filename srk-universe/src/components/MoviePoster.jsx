import { useState } from "react";
import { Film } from "lucide-react";
import "../styles/MoviePoster.css";

function MoviePoster({ src, title, compact = false }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className={`movie-poster ${compact ? "compact" : ""}`}>
      {src && !imageError ? (
        <img
          src={src}
          alt={`${title} movie poster`}
          loading="lazy"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="poster-fallback">
          <Film size={36} />
          <span>SRK UNIVERSE</span>
          <h3>{title}</h3>
        </div>
      )}
    </div>
  );
}

export default MoviePoster;