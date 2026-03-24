import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './Auth.module.css';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', isPremium: false });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = register(form.name, form.email, form.password, form.isPremium);
    if (result.error) return setError(result.error);
    navigate('/');
  };

  return (
    <div className={styles.page}>
      <div className={styles.box}>
        <div className={styles.logo}><span className={styles.red}>V</span>SC</div>
        <h2 className={styles.title}>Kayıt Ol</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            className={styles.input}
            type="text"
            placeholder="İsim"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            className={styles.input}
            type="email"
            placeholder="E-posta"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            className={styles.input}
            type="password"
            placeholder="Şifre"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
          <label className={styles.premiumLabel}>
            <input
              type="checkbox"
              checked={form.isPremium}
              onChange={(e) => setForm({ ...form, isPremium: e.target.checked })}
              className={styles.checkbox}
            />
            <span>
              <strong className={styles.red}>Premium</strong> üye ol{' '}
              <span className={styles.premiumDesc}>— kişisel film önerileri al</span>
            </span>
          </label>
          {error && <p className={styles.error}>{error}</p>}
          <button type="submit" className={styles.btn}>Kayıt Ol</button>
        </form>
        <p className={styles.hint}>
          Zaten üye misin? <Link to="/login" className={styles.link}>Giriş Yap</Link>
        </p>
      </div>
    </div>
  );
}
