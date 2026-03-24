const API_KEY = '8265bd1679663a7ea12ac168da84d2e8';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';
const LANGUAGE = 'tr-TR';

export const getImageUrl = (path) =>
  path ? `${IMAGE_BASE}${path}` : null;

const get = async (endpoint, params = {}) => {
  const url = new URL(`${BASE_URL}${endpoint}`);
  url.searchParams.set('api_key', API_KEY);
  url.searchParams.set('language', LANGUAGE);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = await fetch(url);
  if (!res.ok) throw new Error('API hatası');
  return res.json();
};

export const getNowPlaying = () => get('/movie/now_playing');
export const getUpcoming = () => get('/movie/upcoming');
export const getMoviesByGenre = (genreId, page = 1) =>
  get('/discover/movie', { with_genres: genreId, sort_by: 'popularity.desc', page });
export const getGenres = () => get('/genre/movie/list');
export const getMovieDetails = (id) => get(`/movie/${id}`, { append_to_response: 'credits' });
export const getSimilarMovies = (id) => get(`/movie/${id}/similar`);
export const searchMovies = (query) => get('/search/movie', { query });
