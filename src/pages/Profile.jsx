import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import MovieCard from '../components/MovieCard';
import styles from './Profile.module.css';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('liked');

  if (!user) {
    return (
      <div className={styles.notLoggedIn}>
        <h2>Profil</h2>
        <p>Bu sayfayı görmek için giriş yapmalısın.</p>
        <Link to="/login" className={styles.btn}>Giriş Yap</Link>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const current = tab === 'liked' ? user.liked : user.watchlist;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.avatar}>{user.name[0].toUpperCase()}</div>
        <div className={styles.info}>
          <h1 className={styles.name}>{user.name}</h1>
          <p className={styles.email}>{user.email}</p>
          {user.isPremium && (
            <span className={styles.premiumBadge}>⭐ Premium Üye</span>
          )}
        </div>
        <button onClick={handleLogout} className={styles.logoutBtn}>Çıkış Yap</button>
      </div>

      {user.isPremium && (
        <div className={styles.premiumNote}>
          <span>⭐</span>
          <span>Premium üye olarak film detay sayfalarında <strong>kişisel film önerileri</strong> alıyorsun.</span>
        </div>
      )}

      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${tab === 'liked' ? styles.activeTab : ''}`}
          onClick={() => setTab('liked')}
        >
          ❤️ Beğendiklerim ({user.liked.length})
        </button>
        <button
          className={`${styles.tab} ${tab === 'watchlist' ? styles.activeTab : ''}`}
          onClick={() => setTab('watchlist')}
        >
          📋 Listem ({user.watchlist.length})
        </button>
      </div>

      {current.length === 0 ? (
        <div className={styles.empty}>
          <p>{tab === 'liked' ? 'Henüz beğendiğin bir film yok.' : 'Listende henüz film yok.'}</p>
          <Link to="/" className={styles.browseBtn}>Filmlere Göz At</Link>
        </div>
      ) : (
        <div className={styles.grid}>
          {current.map((m) => <MovieCard key={m.id} movie={m} />)}
        </div>
      )}
    </div>
  );
}
