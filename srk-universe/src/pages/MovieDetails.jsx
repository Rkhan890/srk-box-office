
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, Film } from "lucide-react";
import { movies, movieDetails } from "../data/Movies";
import "../styles/MovieDetails.css";

export default function MovieDetails() {
  const { id } = useParams();

  const movie = movies.find((item) => item.id === Number(id));
  const details = movieDetails[movie?.id];

  if (!movie) {
    return (
      <div className="movie-not-found">
        <h1>Movie Not Found</h1>
        <Link to="/movies">Back to Movies</Link>
      </div>
    );
  }

  return (
    <section className="movie-detail-page">

      <Link to="/movies" className="back-movies">
        <ArrowLeft size={18} />
        BACK TO MOVIES
      </Link>

      <div className="detail-layout">

        <div className="detail-poster">
          <div className="detail-poster-design">
            <Film size={55} />
            <span>SRK</span>
            <small>UNIVERSE</small>
          </div>
          <span className="detail-category">{movie.category}</span>
        </div>

        <div className="detail-content">

          <span className="detail-eyebrow">
            THE SRK FILM COLLECTION
          </span>

          <h1>{movie.title}</h1>

          <div className="detail-meta">
            <span><Calendar size={15} /> {movie.year}</span>
            <span><Film size={15} /> {movie.category}</span>
            {details?.runtime && (
              <span><Clock size={15} /> {details.runtime}</span>
            )}
          </div>

          <div className="detail-divider" />

          <h3>ABOUT THE MOVIE</h3>
          <p className="detail-synopsis">
            {details?.synopsis ||
              `Explore ${movie.title}, part of Shah Rukh Khan's cinematic journey. Movie information will be updated as verified details are added to our database.`}
          </p>

          <div className="detail-information">

            <div>
              <span>DIRECTOR</span>
              <strong>{details?.director || "Information coming soon"}</strong>
            </div>

            <div>
              <span>GENRE</span>
              <strong>{details?.genre || "Information coming soon"}</strong>
            </div>

            <div>
              <span>LANGUAGE</span>
              <strong>{details?.language || "Hindi"}</strong>
            </div>

          </div>

          <div className="detail-cast">
            <h3>CAST</h3>
            <div className="cast-list">
              {details?.cast?.map((person) => (
                <span key={person}>{person}</span>
              )) || <span>Cast information coming soon</span>}
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}
