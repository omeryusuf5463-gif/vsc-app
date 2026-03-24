import { NavLink } from 'react-router-dom';
import styles from './BottomBar.module.css';

export default function BottomBar() {
  return (
    <nav className={styles.bar}>
      <NavLink to="/" end className={({ isActive }) => isActive ? `${styles.item} ${styles.active}` : styles.item}>
        <span className={styles.icon}>🎬</span>
        <span>Vizyondakiler</span>
      </NavLink>
      <NavLink to="/upcoming" className={({ isActive }) => isActive ? `${styles.item} ${styles.active}` : styles.item}>
        <span className={styles.icon}>📅</span>
        <span>Bu Hafta</span>
      </NavLink>
      <NavLink to="/catalog" className={({ isActive }) => isActive ? `${styles.item} ${styles.active}` : styles.item}>
        <span className={styles.icon}>🎞️</span>
        <span>Katalog</span>
      </NavLink>
      <NavLink to="/profile" className={({ isActive }) => isActive ? `${styles.item} ${styles.active}` : styles.item}>
        <span className={styles.icon}>👤</span>
        <span>Profil</span>
      </NavLink>
    </nav>
  );
}
