import { Link } from 'react-router-dom';
import { getImageUrl } from '../api/tmdb';
import { useAuth } from '../context/AuthContext';
import styles from './MovieCard.module.css';

export default function MovieCard({ movie }) {
  const { user, toggleLike, toggleWatchlist, isLiked, isInWatchlist } = useAuth();

  const poster = getImageUrl(movie.poster_path);
  const rating = movie.vote_average?.toFixed(1);
  const year = movie.release_date?.slice(0, 4);

  return (
    <div className={styles.card}>
      <Link to={`/movie/${movie.id}`}>
        <div className={styles.poster}>
          {poster ? (
            <img src={poster} alt={movie.title} loading="lazy" />
          ) : (
            <div className={styles.noPoster}>🎬</div>
          )}
          {rating && (
            <div className={styles.rating}>⭐ {rating}</div>
          )}
        </div>
      </Link>
      <div className={styles.info}>
        <Link to={`/movie/${movie.id}`}>
          <h3 className={styles.title}>{movie.title}</h3>
        </Link>
        {year && <span className={styles.year}>{year}</span>}
        {user && (
          <div className={styles.actions}>
            <button
              className={`${styles.actionBtn} ${isLiked(movie.id) ? styles.liked : ''}`}
              onClick={() => toggleLike(movie)}
              title="Beğen"
            >
              {isLiked(movie.id) ? '❤️' : '🤍'}
            </button>
            <button
              className={`${styles.actionBtn} ${isInWatchlist(movie.id) ? styles.listed : ''}`}
              onClick={() => toggleWatchlist(movie)}
              title="Listeye Ekle"
            >
              {isInWatchlist(movie.id) ? '✅' : '➕'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
