import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('vsc_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('vsc_users');
    return saved ? JSON.parse(saved) : [];
  });

  const register = (name, email, password, isPremium = false) => {
    const existing = users.find((u) => u.email === email);
    if (existing) return { error: 'Bu e-posta zaten kayıtlı.' };
    const newUser = { id: Date.now(), name, email, password, isPremium, liked: [], watchlist: [] };
    const updated = [...users, newUser];
    setUsers(updated);
    localStorage.setItem('vsc_users', JSON.stringify(updated));
    setUser(newUser);
    localStorage.setItem('vsc_user', JSON.stringify(newUser));
    return { success: true };
  };

  const login = (email, password) => {
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) return { error: 'E-posta veya şifre hatalı.' };
    setUser(found);
    localStorage.setItem('vsc_user', JSON.stringify(found));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('vsc_user');
  };

  const toggleLike = (movie) => {
    if (!user) return;
    const already = user.liked.find((m) => m.id === movie.id);
    const updated = already
      ? { ...user, liked: user.liked.filter((m) => m.id !== movie.id) }
      : { ...user, liked: [...user.liked, movie] };
    saveUser(updated);
  };

  const toggleWatchlist = (movie) => {
    if (!user) return;
    const already = user.watchlist.find((m) => m.id === movie.id);
    const updated = already
      ? { ...user, watchlist: user.watchlist.filter((m) => m.id !== movie.id) }
      : { ...user, watchlist: [...user.watchlist, movie] };
    saveUser(updated);
  };

  const saveUser = (updated) => {
    setUser(updated);
    localStorage.setItem('vsc_user', JSON.stringify(updated));
    const updatedUsers = users.map((u) => (u.id === updated.id ? updated : u));
    setUsers(updatedUsers);
    localStorage.setItem('vsc_users', JSON.stringify(updatedUsers));
  };

  const upgradeToP = () => {
    if (!user) return;
    saveUser({ ...user, isPremium: true });
  };

  const isLiked = (id) => user?.liked?.some((m) => m.id === id) || false;
  const isInWatchlist = (id) => user?.watchlist?.some((m) => m.id === id) || false;

  return (
    <AuthContext.Provider value={{ user, register, login, logout, toggleLike, toggleWatchlist, isLiked, isInWatchlist, upgradeToP }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
