import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock3 } from 'lucide-react';
import type { Movie } from '../types';
import { fetchTmdbMedia } from '../utils/tmdb';

export function MovieCard({ movie, index = 0 }: { movie: Movie; index?: number }) {
  const [broken, setBroken] = useState(false);
  const isPlaceholder =
    !movie.posterUrl ||
    (!movie.posterUrl.includes('tmdb.org') && !movie.posterUrl.includes('wikimedia.org'));

  const [poster, setPoster] = useState<string | null>(
    isPlaceholder ? null : movie.posterUrl ?? null
  );

  useEffect(() => {
    if (!isPlaceholder && movie.posterUrl) {
      setPoster(movie.posterUrl);
      return;
    }
    let active = true;
    fetchTmdbMedia(movie.title).then((media) => {
      if (active && media.posterUrl) setPoster(media.posterUrl);
    });
    return () => {
      active = false;
    };
  }, [movie.title, movie.posterUrl, isPlaceholder]);

  return (
    <motion.article
      className="movie-card"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.045, 0.35), duration: 0.45 }}
      whileHover={{ y: -6 }}
    >
      <Link to={`/movies/${movie.id}`} className="poster-wrap">
        {poster && !broken ? (
          <img
            src={poster}
            alt={`${movie.title} poster`}
            referrerPolicy="no-referrer"
            onError={() => setBroken(true)}
          />
        ) : (
          <div className="poster-fallback">
            <span className="poster-kicker">SPOTLIGHT ORIGINAL SELECTION</span>
            <strong>{movie.title}</strong>
            <span>
              {movie.genre} · {movie.Language}
            </span>
          </div>
        )}
        <span className="poster-shade" />
        <span className="poster-cert">{movie.certificate || 'U/A'}</span>
        <span className="poster-cta">
          Explore film <span>↗</span>
        </span>
      </Link>
      <div className="movie-meta">
        <Link to={`/movies/${movie.id}`} className="movie-title">
          {movie.title}
        </Link>
        <div className="movie-sub">
          <span>{movie.genre || 'Cinema'}</span>
          <span className="meta-dot">·</span>
          <span>{movie.Language}</span>
        </div>
        <div className="movie-duration">
          <Clock3 size={12} />
          {movie.durationTime} min
        </div>
      </div>
    </motion.article>
  );
}
