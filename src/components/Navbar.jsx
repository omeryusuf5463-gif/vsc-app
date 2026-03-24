import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className={styles.nav}>
      <Link to="/" className={styles.logo}>
        <span className={styles.logoV}>V</span>SC
      </Link>
      <div className={styles.links}>
        <Link to="/" className={styles.link}>Vizyondakiler</Link>
        <Link to="/catalog" className={styles.link}>Film Kataloğu</Link>
        {!user?.isPremium && (
          <Link to="/premium" className={styles.premiumLink}>⭐ Premium</Link>
        )}
        {user ? (
          <>
            <Link to="/profile" className={styles.link}>
              {user.isPremium ? '⭐ ' : ''}{user.name}
            </Link>
            <button onClick={handleLogout} className={styles.btn}>Çıkış</button>
          </>
        ) : (
          <>
            <Link to="/login" className={styles.link}>Giriş Yap</Link>
            <Link to="/register" className={styles.btnRed}>Kayıt Ol</Link>
          </>
        )}
      </div>
    </nav>
  );
}
