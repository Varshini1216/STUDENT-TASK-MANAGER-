import { useState } from 'react';
import { api } from '../api.js';

export default function AuthPage({ onLogin }) {
  const [isNew, setIsNew] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      onLogin(await api(`/auth/${isNew ? 'register' : 'login'}`, { method: 'POST', body: form }));
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <main className="auth">
      <h1>Never miss a deadline.</h1>
      <form className="panel" onSubmit={submit}>
        <h2>{isNew ? 'Create your account' : 'Log in'}</h2>
        {isNew && (
          <label>Name<input name="name" value={form.name} onChange={change} maxLength="60" required /></label>
        )}
        <label>Email<input name="email" type="email" value={form.email} onChange={change} required /></label>
        <label>Password
          <input name="password" type="password" value={form.password} onChange={change}
            minLength={isNew ? 8 : undefined} maxLength="72" required />
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        <button disabled={busy}>{busy ? 'Please wait…' : isNew ? 'Register' : 'Log in'}</button>
        <button type="button" className="link" onClick={() => { setIsNew(!isNew); setError(''); }}>
          {isNew ? 'I already have an account' : 'Create a new account'}
        </button>
      </form>
    </main>
  );
}
