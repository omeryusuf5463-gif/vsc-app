import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './Premium.module.css';

export default function Premium() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleBuy = async () => {
    if (!user) return navigate('/register');
    if (user.isPremium) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/create-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, userEmail: user.email }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError('Ödeme başlatılamadı. Lütfen tekrar deneyin.');
      }
    } catch {
      setError('Sunucuya bağlanılamadı.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.badge}>⭐ PREMIUM</div>
        <h1>Film deneyimini <span className={styles.red}>yükselt</span></h1>
        <p className={styles.sub}>Sadece <strong>49 ₺</strong>'ye tüm premium özelliklere eriş</p>
      </div>

      <div className={styles.cards}>
        <div className={styles.freeCard}>
          <h2>Ücretsiz</h2>
          <p className={styles.price}>0 ₺</p>
          <ul className={styles.features}>
            <li className={styles.yes}>✓ Vizyondaki filmler</li>
            <li className={styles.yes}>✓ Film kataloğu</li>
            <li className={styles.yes}>✓ Film detayları</li>
            <li className={styles.yes}>✓ Beğeni & liste</li>
            <li className={styles.no}>✗ Kişisel film önerileri</li>
            <li className={styles.no}>✗ "Bunu izlediysen..." özelliği</li>
            <li className={styles.no}>✗ Sınırsız liste</li>
          </ul>
          {!user && (
            <Link to="/register" className={styles.freeBtn}>Ücretsiz Başla</Link>
          )}
        </div>

        <div className={styles.premiumCard}>
          <div className={styles.popular}>EN POPÜLER</div>
          <h2>Premium</h2>
          <p className={styles.price}>49 <span>₺</span></p>
          <p className={styles.once}>tek seferlik ödeme</p>
          <ul className={styles.features}>
            <li className={styles.yes}>✓ Vizyondaki filmler</li>
            <li className={styles.yes}>✓ Film kataloğu</li>
            <li className={styles.yes}>✓ Film detayları</li>
            <li className={styles.yes}>✓ Beğeni & liste</li>
            <li className={styles.yes}>✓ Kişisel film önerileri</li>
            <li className={styles.yes}>✓ "Bunu izlediysen..." özelliği</li>
            <li className={styles.yes}>✓ Sınırsız liste</li>
          </ul>
          {user?.isPremium ? (
            <div className={styles.alreadyPremium}>⭐ Zaten Premium üyesin!</div>
          ) : (
            <button
              className={styles.buyBtn}
              onClick={handleBuy}
              disabled={loading}
            >
              {loading ? 'Yönlendiriliyor...' : user ? 'Şimdi Satın Al →' : 'Kayıt Ol & Satın Al →'}
            </button>
          )}
          {error && <p className={styles.error}>{error}</p>}
          <p className={styles.secure}>🔒 Güvenli ödeme — Stripe ile</p>
        </div>
      </div>
    </div>
  );
}
