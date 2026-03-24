import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './Auth.module.css';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(form.email, form.password);
    if (result.error) return setError(result.error);
    navigate('/');
  };

  return (
    <div className={styles.page}>
      <div className={styles.box}>
        <div className={styles.logo}><span className={styles.red}>V</span>SC</div>
        <h2 className={styles.title}>Giriş Yap</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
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
          {error && <p className={styles.error}>{error}</p>}
          <button type="submit" className={styles.btn}>Giriş Yap</button>
        </form>
        <p className={styles.hint}>
          Hesabın yok mu? <Link to="/register" className={styles.link}>Kayıt Ol</Link>
        </p>
      </div>
    </div>
  );
}
