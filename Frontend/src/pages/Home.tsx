import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, RefreshCw, ArrowUpRight, Film, ChevronDown, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../lib/apiClient';
import { useApp } from '../context/AppContext';
import type { Movie } from '../types';
import { MovieCard } from '../components/MovieCard';
import { fetchTmdbMedia } from '../utils/tmdb';

const cities = ['Bengaluru', 'Delhi', 'Mumbai', 'Hyderabad'];

type HeroMedia = { backdropUrl: string | null; trailerUrl: string | null };

export default function Home() {
  const { city, setCity, toast } = useApp();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('All films');
  const [custom, setCustom] = useState('');
  const [cityOpen, setCityOpen] = useState(false);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [heroMedia, setHeroMedia] = useState<HeroMedia>({ backdropUrl: null, trailerUrl: null });
  const [backdropFailed, setBackdropFailed] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      setMovies(await api.movies());
    } catch (e) {
      toast(e instanceof Error ? e.message : 'Could not load movies. Check that your backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void load(); }, []);

  const genres = useMemo(
    () => ['All films', ...Array.from(new Set(movies.map((m) => m.genre).filter(Boolean)))],
    [movies]
  );
  const filtered = movies.filter(
    (m) => (genre === 'All films' || m.genre === genre) &&
      `${m.title} ${m.genre} ${m.Language}`.toLowerCase().includes(query.toLowerCase())
  );
  const featured = movies.length ? movies[featuredIndex % movies.length] : undefined;

  useEffect(() => {
    if (movies.length < 2) return;
    const timer = window.setInterval(() => setFeaturedIndex((i) => (i + 1) % movies.length), 7000);
    return () => window.clearInterval(timer);
  }, [movies.length]);

  useEffect(() => {
    let active = true;
    setHeroMedia({ backdropUrl: null, trailerUrl: null });
    setBackdropFailed(false);
    if (!featured) return () => { active = false; };
    fetchTmdbMedia(featured.title).then((media) => {
      if (active) setHeroMedia({ backdropUrl: media.backdropUrl, trailerUrl: media.trailerUrl });
    });
    return () => { active = false; };
  }, [featured?.id, featured?.title]);

  return (
    <div className="page-wrap home-page">
      <section className={`hero hero-cinematic${heroMedia.backdropUrl && !backdropFailed ? ' has-backdrop' : ''}`}>
        <div className="hero-backdrop" aria-hidden="true">
          {heroMedia.backdropUrl && !backdropFailed && (
            <img src={heroMedia.backdropUrl} alt="" onError={() => setBackdropFailed(true)} />
          )}
        </div>
        <div className="hero-glow" />
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> THE ART OF THE BIG SCREEN</div>
          <AnimatePresence mode="wait">
            {featured ? (
              <motion.div key={featured.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.45 }}>
                <h1>Some stories<br />stay with <em>you.</em></h1>
                <div className="hero-featured-title">{featured.title}</div>
                <p className="hero-description">{featured.description?.trim() || 'A little less scrolling. A little more feeling. Find your next unforgettable night at the movies.'}</p>
                <div className="hero-tags">
                  <span>{featured.certificate || 'Cinema'}</span>
                  <span>{featured.Language}</span>
                  <span>{featured.durationTime} min</span>
                </div>
                <div className="hero-actions">
                  <Link className="button button-gold" to={`/movies/${featured.id}`}>Discover the film <ArrowUpRight size={16} /></Link>
                  {heroMedia.trailerUrl && <a className="button button-quiet" href={heroMedia.trailerUrl} target="_blank" rel="noreferrer"><Play size={14} /> Watch trailer</a>}
                </div>
              </motion.div>
            ) : (
              <div><h1>Some stories<br />stay with <em>you.</em></h1><p className="hero-description">A little less scrolling. A little more feeling. Find your next unforgettable night at the movies.</p></div>
            )}
          </AnimatePresence>
          <div className="hero-footnote"><span className="tiny-star">✳</span> Curated for the love of cinema</div>
        </div>
       <div className="hero-art" aria-hidden="true">
  {!heroMedia.backdropUrl || backdropFailed ? (
    <>
      <div className="hero-orbit orbit-one" />
      <div className="hero-orbit orbit-two" />
      <div className="hero-spotlight" />
      <div className="hero-film-mark">
        <Film size={42} strokeWidth={1} />
        <span>THE<br />MAGIC<br />OF CINEMA</span>
      </div>
    </>
  ) : (
    <div className="hero-art-caption">NOW IN THE SPOTLIGHT</div>
  )}
</div>
        <div className="hero-index"><span>{String(featuredIndex + 1).padStart(2, '0')}</span><i /><span>{String(Math.max(movies.length, 1)).padStart(2, '0')}</span></div>
      </section>

      <section className="discovery-toolbar">
        <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> YOUR NEXT NIGHT OUT</div><h2>Now showing<span className="gold-period">.</span></h2></div><button className="refresh-button" onClick={load} disabled={loading}><RefreshCw size={14} className={loading ? 'spin' : ''} /> Refresh catalogue</button></div>
        <div className="filter-row">
          <div className="city-picker-wrap"><button className="city-picker" onClick={() => setCityOpen(!cityOpen)}><MapPin size={15} />{city}<ChevronDown size={14} /></button>{cityOpen && <div className="city-menu">{cities.map((c) => <button key={c} onClick={() => { setCity(c); setCityOpen(false); }}>{c}{city === c ? ' ✓' : ''}</button>)}<div className="custom-city"><input value={custom} onChange={(e) => setCustom(e.target.value)} placeholder="Your city..." /><button onClick={() => { if (custom.trim()) { setCity(custom.trim()); setCityOpen(false); } }}>Set</button></div></div>}</div>
          <div className="genre-pills">{genres.map((g) => <button key={g} onClick={() => setGenre(g)} className={genre === g ? 'active' : ''}>{g}</button>)}</div>
          <label className="search-box"><Search size={15} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find a film..." /><kbd>⌘ K</kbd></label>
        </div>
      </section>

      <section className="catalogue">
        {loading ? <div className="movie-grid">{Array.from({ length: 8 }, (_, i) => <div className="skeleton-card" key={i}><div className="skeleton-poster shimmer" /><div className="skeleton-line shimmer" /><div className="skeleton-line short shimmer" /></div>)}</div>
          : filtered.length ? <div className="movie-grid">{filtered.map((m, i) => <MovieCard movie={m} index={i} key={m.id} />)}</div>
            : <div className="empty-state"><Film size={30} /><h3>{movies.length ? 'No films found' : 'The screen is waiting.'}</h3><p>{movies.length ? 'Try another title or genre.' : 'Once movies are added to your catalogue, they will appear here.'}</p><button className="text-button" onClick={load}>Try again ↗</button></div>}
      </section>
    </div>
  );
}
