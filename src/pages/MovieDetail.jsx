import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMovieDetails, getSimilarMovies, getImageUrl } from '../api/tmdb';
import { useAuth } from '../context/AuthContext';
import MovieCard from '../components/MovieCard';
import styles from './MovieDetail.module.css';

export default function MovieDetail() {
  const { id } = useParams();
  const { user, toggleLike, toggleWatchlist, isLiked, isInWatchlist } = useAuth();
  const [movie, setMovie] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    Promise.all([getMovieDetails(id), getSimilarMovies(id)])
      .then(([details, sim]) => {
        setMovie(details);
        setSimilar((sim.results || []).slice(0, 8));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className={styles.loading}>Yükleniyor...</div>;
  if (!movie) return <div className={styles.loading}>Film bulunamadı.</div>;

  const poster = getImageUrl(movie.poster_path);
  const backdrop = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
    : null;
  const director = movie.credits?.crew?.find((c) => c.job === 'Director');
  const writer = movie.credits?.crew?.find((c) => c.job === 'Writer' || c.job === 'Screenplay');
  const cast = movie.credits?.cast?.slice(0, 6) || [];
  const year = movie.release_date?.slice(0, 4);
  const rating = movie.vote_average?.toFixed(1);

  return (
    <div className={styles.page}>
      {backdrop && (
        <div className={styles.backdrop} style={{ backgroundImage: `url(${backdrop})` }}>
          <div className={styles.backdropOverlay} />
        </div>
      )}
      <div className={styles.content}>
        <div className={styles.main}>
          <div className={styles.posterWrap}>
            {poster ? (
              <img src={poster} alt={movie.title} className={styles.poster} />
            ) : (
              <div className={styles.noPoster}>🎬</div>
            )}
          </div>
          <div className={styles.details}>
            <h1 className={styles.title}>{movie.title}</h1>
            <div className={styles.meta}>
              {year && <span className={styles.tag}>{year}</span>}
              {rating && <span className={styles.tag}>⭐ {rating}</span>}
              {movie.runtime > 0 && <span className={styles.tag}>{movie.runtime} dk</span>}
              {movie.genres?.map((g) => (
                <span key={g.id} className={styles.genreTag}>{g.name}</span>
              ))}
            </div>
            {movie.overview && (
              <p className={styles.overview}>{movie.overview}</p>
            )}
            <div className={styles.crew}>
              {director && (
                <div className={styles.crewItem}>
                  <span className={styles.crewLabel}>Yönetmen</span>
                  <span className={styles.crewName}>{director.name}</span>
                </div>
              )}
              {writer && (
                <div className={styles.crewItem}>
                  <span className={styles.crewLabel}>Yazar</span>
                  <span className={styles.crewName}>{writer.name}</span>
                </div>
              )}
            </div>
            {cast.length > 0 && (
              <div className={styles.castSection}>
                <h3 className={styles.castTitle}>Başrol Oyuncuları</h3>
                <div className={styles.cast}>
                  {cast.map((c) => (
                    <span key={c.id} className={styles.actor}>{c.name}</span>
                  ))}
                </div>
              </div>
            )}
            {user && (
              <div className={styles.actions}>
                <button
                  className={`${styles.actionBtn} ${isLiked(movie.id) ? styles.active : ''}`}
                  onClick={() => toggleLike(movie)}
                >
                  {isLiked(movie.id) ? '❤️ Beğenildi' : '🤍 Beğen'}
                </button>
                <button
                  className={`${styles.actionBtn} ${isInWatchlist(movie.id) ? styles.active : ''}`}
                  onClick={() => toggleWatchlist(movie)}
                >
                  {isInWatchlist(movie.id) ? '✅ Listede' : '➕ Listeye Ekle'}
                </button>
              </div>
            )}
            {!user && (
              <p className={styles.loginHint}>
                <Link to="/login" style={{ color: '#e50914' }}>Giriş yap</Link> veya{' '}
                <Link to="/register" style={{ color: '#e50914' }}>kayıt ol</Link> — beğen ve listeye ekle
              </p>
            )}
          </div>
        </div>

        {similar.length > 0 && (
          <div className={styles.similar}>
            <h2 className={styles.sectionTitle}>
              {user?.isPremium ? '⭐ Premium — Benzer Filmler' : 'Benzer Filmler'}
            </h2>
            {!user?.isPremium && (
              <p className={styles.premiumHint}>
                <Link to="/register" style={{ color: '#e50914' }}>Premium</Link> üye ol — kişisel film önerileri al
              </p>
            )}
            <div className={styles.grid}>
              {similar.map((m) => <MovieCard key={m.id} movie={m} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
