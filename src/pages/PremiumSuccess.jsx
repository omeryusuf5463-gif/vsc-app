import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './PremiumSuccess.module.css';

export default function PremiumSuccess() {
  const [searchParams] = useSearchParams();
  const { user, upgradeToP } = useAuth();
  const [status, setStatus] = useState('checking'); // checking | success | failed

  useEffect(() => {
    const sessionId = searchParams.get('session_id');
    if (!sessionId) return setStatus('failed');

    fetch(`/api/verify-payment?session_id=${sessionId}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.success) {
          upgradeToP();
          setStatus('success');
        } else {
          setStatus('failed');
        }
      })
      .catch(() => setStatus('failed'));
  }, []);

  if (status === 'checking') {
    return (
      <div className={styles.page}>
        <div className={styles.spinner}>⏳</div>
        <p>Ödeme doğrulanıyor...</p>
      </div>
    );
  }

  if (status === 'failed') {
    return (
      <div className={styles.page}>
        <div className={styles.icon}>❌</div>
        <h2>Ödeme doğrulanamadı</h2>
        <p>Bir sorun oluştu. Lütfen bizimle iletişime geç.</p>
        <Link to="/premium" className={styles.btn}>Tekrar Dene</Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.icon}>🎉</div>
      <h2>Premium üyeliğin aktif!</h2>
      <p>Artık kişisel film önerileri alabilir, sınırsız liste yapabilirsin.</p>
      <Link to="/" className={styles.btn}>Filmlere Göz At →</Link>
    </div>
  );
}
