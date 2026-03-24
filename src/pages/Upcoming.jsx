import { useEffect, useState } from 'react';
import { getUpcoming } from '../api/tmdb';
import MovieCard from '../components/MovieCard';
import styles from './Home.module.css';

export default function Upcoming() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUpcoming()
      .then((data) => setMovies(data.results || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <h1>Bu Hafta <span className={styles.red}>Vizyona Giriyor</span></h1>
        <p>Yakında sinemalarda olacak filmler</p>
      </div>
      {loading ? (
        <div className={styles.loading}>Yükleniyor...</div>
      ) : (
        <div className={styles.grid}>
          {movies.map((m) => (
            <div key={m.id}>
              <MovieCard movie={m} />
              {m.release_date && (
                <div style={{ textAlign: 'center', fontSize: 12, color: '#e50914', marginTop: 6, fontWeight: 600 }}>
                  📅 {new Date(m.release_date).toLocaleDateString('tr-TR')}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
