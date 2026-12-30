import { useState } from 'react';
import AuthPage from './pages/AuthPage.jsx';
import Dashboard from './pages/Dashboard.jsx';

export default function App() {
  const [user, setUser] = useState(() =>
    localStorage.getItem('token') ? JSON.parse(localStorage.getItem('user')) : null
  );

  function login({ token, user }) {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setUser(user);
  }

  function logout() {
    localStorage.clear();
    setUser(null);
  }

  return user ? <Dashboard user={user} onLogout={logout} /> : <AuthPage onLogin={login} />;
}
