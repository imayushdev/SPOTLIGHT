const TMDB_TOKEN = (import.meta as unknown as { env: Record<string, string> }).env?.VITE_TMDB_TOKEN;
const CACHE_KEY = 'spotlight_tmdb_media_v2';

const TMDB_API_BASE = 'https://api.themoviedb.org/3';
const TMDB_IMG_BASE = 'https://image.tmdb.org/t/p';
const YT_EMBED_BASE = 'https://www.youtube.com/embed';

export interface TmdbMedia {
  posterUrl: string | null;
  backdropUrl: string | null;
  trailerUrl: string | null;
}

function getCache(): Record<string, TmdbMedia> {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY) || '{}');
  } catch {
    return {};
  }
}

function setCache(title: string, data: TmdbMedia) {
  try {
    const cache = getCache();
    cache[title.trim().toLowerCase()] = data;
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch {
    // Caching is optional; media can still be displayed without it.
  }
}

const emptyMedia = (): TmdbMedia => ({ posterUrl: null, backdropUrl: null, trailerUrl: null });

export async function fetchTmdbMedia(title: string): Promise<TmdbMedia> {
  if (!title?.trim() || !TMDB_TOKEN) return emptyMedia();

  const cacheKey = title.trim().toLowerCase();
  const cached = getCache()[cacheKey];
  if (cached) return cached;

  const headers = {
    Authorization: `Bearer ${TMDB_TOKEN}`,
    accept: 'application/json',
  };

  try {
    const searchRes = await fetch(
      `${TMDB_API_BASE}/search/movie?query=${encodeURIComponent(title.trim())}`,
      { headers }
    );
    if (!searchRes.ok) return emptyMedia();
    const searchData = await searchRes.json();
    const match = searchData?.results?.[0];
    if (!match) {
      const empty = emptyMedia();
      setCache(cacheKey, empty);
      return empty;
    }

    const posterUrl = match.poster_path ? `${TMDB_IMG_BASE}/w500${match.poster_path}` : null;
    const backdropUrl = match.backdrop_path ? `${TMDB_IMG_BASE}/w1280${match.backdrop_path}` : null;

    let trailerUrl: string | null = null;
    const videoRes = await fetch(`${TMDB_API_BASE}/movie/${match.id}/videos`, { headers });
    if (videoRes.ok) {
      const videoData = await videoRes.json();
      const videos = Array.isArray(videoData?.results) ? videoData.results : [];
      const trailer = videos.find(
        (v: { site?: string; type?: string; key?: string; official?: boolean }) =>
          v.site === 'YouTube' && v.type === 'Trailer' && Boolean(v.key) && v.official
      ) || videos.find(
        (v: { site?: string; type?: string; key?: string }) =>
          v.site === 'YouTube' && (v.type === 'Trailer' || v.type === 'Teaser') && Boolean(v.key)
      );
      if (trailer?.key) trailerUrl = `${YT_EMBED_BASE}/${trailer.key}`;
    }

    const media = { posterUrl, backdropUrl, trailerUrl };
    setCache(cacheKey, media);
    return media;
  } catch {
    return emptyMedia();
  }
}
