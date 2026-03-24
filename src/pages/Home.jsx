import { useEffect, useState } from 'react';
import { getNowPlaying } from '../api/tmdb';
import MovieCard from '../components/MovieCard';
import styles from './Home.module.css';

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getNowPlaying()
      .then((data) => setMovies(data.results || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <h1>Şu An <span className={styles.red}>Vizyonda</span></h1>
        <p>Sinemalarda gösterilen güncel filmler</p>
      </div>
      {loading ? (
        <div className={styles.loading}>Yükleniyor...</div>
      ) : (
        <div className={styles.grid}>
          {movies.map((m) => <MovieCard key={m.id} movie={m} />)}
        </div>
      )}
    </div>
  );
}
