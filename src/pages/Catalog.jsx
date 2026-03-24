import { useEffect, useState } from 'react';
import { getGenres, getMoviesByGenre } from '../api/tmdb';
import MovieCard from '../components/MovieCard';
import styles from './Catalog.module.css';

export default function Catalog() {
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getGenres().then((data) => {
      setGenres(data.genres || []);
      if (data.genres?.length) setSelectedGenre(data.genres[0]);
    });
  }, []);

  useEffect(() => {
    if (!selectedGenre) return;
    setLoading(true);
    getMoviesByGenre(selectedGenre.id, page)
      .then((data) => {
        setMovies(data.results || []);
        setTotalPages(Math.min(data.total_pages, 20));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [selectedGenre, page]);

  const handleGenre = (g) => {
    setSelectedGenre(g);
    setPage(1);
    setMovies([]);
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Film <span className={styles.red}>Kataloğu</span></h1>
        <p>Kategoriye göre filmlere göz at</p>
      </div>
      <div className={styles.genres}>
        {genres.map((g) => (
          <button
            key={g.id}
            className={`${styles.genreBtn} ${selectedGenre?.id === g.id ? styles.active : ''}`}
            onClick={() => handleGenre(g)}
          >
            {g.name}
          </button>
        ))}
      </div>
      {loading ? (
        <div className={styles.loading}>Yükleniyor...</div>
      ) : (
        <>
          <div className={styles.grid}>
            {movies.map((m) => <MovieCard key={m.id} movie={m} />)}
          </div>
          {totalPages > 1 && (
            <div className={styles.pagination}>
              <button
                className={styles.pageBtn}
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
              >
                ← Önceki
              </button>
              <span className={styles.pageInfo}>{page} / {totalPages}</span>
              <button
                className={styles.pageBtn}
                disabled={page === totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                Sonraki →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
