import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CalendarDays, Clock3, MapPin, Ticket, Play, X, ExternalLink } from 'lucide-react';
import { api } from '../lib/apiClient';
import { useApp } from '../context/AppContext';
import { fetchTmdbMedia } from '../utils/tmdb';
import type { Movie, Show } from '../types';

const YT_NOCOOKIE = ['https:/', 'www.youtube-nocookie.com', 'embed'].join('/');
const YT_WATCH = ['https:/', 'www.youtube.com', 'watch'].join('/');

const day = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export default function MovieExperience() {
  const { movieId } = useParams();
  const { city, toast } = useApp();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [shows, setShows] = useState<Show[]>([]);
  const [date, setDate] = useState(day(new Date()));
  const [loading, setLoading] = useState(true);
  const [tmdbMedia, setTmdbMedia] = useState<{ posterUrl: string | null; trailerUrl: string | null }>({
    posterUrl: null,
    trailerUrl: null,
  });
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    api.movies().then((ms) => setMovie(ms.find((m) => m.id === Number(movieId)) || null)).catch((e) => toast(e.message));
  }, [movieId]);

  useEffect(() => {
    if (!movie?.title) return;
    let active = true;
    fetchTmdbMedia(movie.title).then((media) => {
      if (active) setTmdbMedia(media);
    });
    return () => { active = false; };
  }, [movie?.title]);

  useEffect(() => {
    setLoading(true);
    api.shows(city, date).then((s) => setShows(s.filter((x) => x.movie?.id === Number(movieId)))).catch((e) => toast(e.message)).finally(() => setLoading(false));
  }, [city, date, movieId]);

  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d;
  });

  const grouped = shows.reduce<Record<string, Show[]>>((acc, s) => {
    const key = s.theatre?.name || 'Cinema';
    (acc[key] ??= []).push(s);
    return acc;
  }, {});

  if (!movie) {
    return (
      <div className="page-wrap">
        <Link to="/" className="back-link"><ArrowLeft size={15} /> Back to discovery</Link>
        <div className="empty-state"><h3>Finding your film…</h3></div>
      </div>
    );
  }

  const isPlaceholderPoster = !movie.posterUrl || (!movie.posterUrl.includes('tmdb.org') && !movie.posterUrl.includes('wikimedia.org'));
  const activePoster = isPlaceholderPoster ? tmdbMedia.posterUrl : movie.posterUrl;
  const rawTrailer = tmdbMedia.trailerUrl || movie.trailerUrl || null;
  const videoIdMatch = rawTrailer?.match(/(?:v=|\/embed\/|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  const embedTrailer = videoIdMatch ? `${YT_NOCOOKIE}/${videoIdMatch[1]}` : null;
  const watchUrl = videoIdMatch ? `${YT_WATCH}?v=${videoIdMatch[1]}` : rawTrailer;

  return (
    <div className="page-wrap experience-page">
      <Link to="/" className="back-link"><ArrowLeft size={15} /> Back to discovery</Link>

      <section className="film-hero">
        <div
          className="film-backdrop"
          style={activePoster ? { backgroundImage: `linear-gradient(90deg,#0B0D12 5%,rgba(11,13,18,.84) 48%,rgba(11,13,18,.2)),linear-gradient(0deg,#0B0D12,transparent 70%),url("${activePoster}")` } : {}}
        />
        <div className="film-info">
          <div className="eyebrow"><span className="eyebrow-line" /> THE FEATURE PRESENTATION</div>
          <h1>{movie.title}</h1>
          <div className="film-facts">
            <span>{movie.certificate}</span>
            <span>{movie.Language}</span>
            <span><Clock3 size={13} />{movie.durationTime} min</span>
            <span>{movie.genre}</span>
          </div>
          <p>{movie.description || 'A story waiting to be discovered on the big screen.'}</p>
          <div className="film-actions">
            {embedTrailer && (
              <button type="button" className="button button-quiet" onClick={() => setShowTrailer(true)}>
                <Play size={15} /> Watch trailer
              </button>
            )}
            <a className="button button-gold" href="#showtimes"><Ticket size={15} /> Find showtimes</a>
          </div>
        </div>
        <div className="film-number">SPOTLIGHT SELECTION / {String(movie.id).padStart(2, '0')}</div>
      </section>

      {showTrailer && embedTrailer && (
        <div onClick={() => setShowTrailer(false)} style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1.5rem' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ position: 'relative', width: '100%', maxWidth: '900px', aspectRatio: '16 / 9', backgroundColor: '#0B0D12', borderRadius: '14px', overflow: 'hidden', boxShadow: '0 25px 60px rgba(0,0,0,0.7)' }}>
            {watchUrl && (
              <a href={watchUrl} target="_blank" rel="noreferrer" style={{ position: 'absolute', top: '12px', left: '16px', zIndex: 10, display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(11,13,18,0.85)', color: '#E5B869', border: '1px solid rgba(229,184,105,0.35)', borderRadius: '999px', padding: '6px 14px', fontSize: '12px', textDecoration: 'none' }}>
                Open on YouTube <ExternalLink size={12} />
              </a>
            )}
            <button type="button" onClick={() => setShowTrailer(false)} aria-label="Close trailer" style={{ position: 'absolute', top: '12px', right: '12px', zIndex: 10, background: 'rgba(11,13,18,0.85)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '999px', padding: '6px', cursor: 'pointer' }}>
              <X size={18} />
            </button>
            <iframe src={`${embedTrailer}?autoplay=1&rel=0`} title={`${movie.title} Trailer`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen style={{ width: '100%', height: '100%', border: 'none' }} />
          </div>
        </div>
      )}

      <section className="showtime-section" id="showtimes">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow-line" /> MAKE AN EVENING OF IT</div>
            <h2>Choose your show<span className="gold-period">.</span></h2>
          </div>
          <span className="city-label"><MapPin size={14} />{city}</span>
        </div>
        <div className="date-strip">
          {days.map((d) => (
            <button key={day(d)} className={date === day(d) ? 'selected' : ''} onClick={() => setDate(day(d))}>
              <span>{d.toLocaleDateString('en-IN', { weekday: 'short' })}</span>
              <strong>{d.getDate()}</strong>
              <small>{d.toLocaleDateString('en-IN', { month: 'short' })}</small>
            </button>
          ))}
        </div>
        {loading ? (
          <div className="show-skeletons"><div className="shimmer" /><div className="shimmer" /></div>
        ) : Object.keys(grouped).length ? (
          <div className="theatre-list">
            {Object.entries(grouped).map(([name, items]) => (
              <motion.article className="theatre-card" key={name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <div className="theatre-top">
                  <div>
                    <h3>{name}</h3>
                    <p><MapPin size={12} />{items[0].theatre?.address || city}</p>
                  </div>
                  <span className="theatre-count">{items.length} {items.length === 1 ? 'show' : 'shows'}</span>
                </div>
                <div className="showtimes">
                  {items.map((s) => (
                    <Link to={`/shows/${s.id}/seats`} state={{ date }} className="showtime-pill" key={s.id}>
                      <strong>{new Date(s.StartAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })}</strong>
                      <span>₹{s.ticketPrice}</span>
                    </Link>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="empty-state compact">
            <CalendarDays size={26} />
            <h3>No shows listed for this date</h3>
            <p>Try another day. New screenings appear as soon as your catalogue is updated.</p>
          </div>
        )}
      </section>
    </div>
  );
}
