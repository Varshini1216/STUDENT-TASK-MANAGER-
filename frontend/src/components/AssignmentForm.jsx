import { useState } from 'react';

export default function AssignmentForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState({
    title: initial.title || '',
    subject: initial.subject || '',
    description: initial.description || '',
    dueDate: initial.dueDate?.slice(0, 10) || '',
  });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const field = (name) => ({
    value: form[name],
    onChange: (e) => setForm({ ...form, [name]: e.target.value }),
  });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await onSave(form);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <form className="panel" onSubmit={submit}>
      <h2>{initial._id ? 'Edit assignment' : 'New assignment'}</h2>
      <label>Title<input {...field('title')} maxLength="100" required /></label>
      <label>Subject<input {...field('subject')} maxLength="60" required /></label>
      <label>Deadline<input type="date" {...field('dueDate')} required /></label>
      <label>Description<textarea {...field('description')} maxLength="500" rows="3" /></label>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="actions">
        <button disabled={busy}>{busy ? 'Saving…' : 'Save assignment'}</button>
        <button type="button" className="secondary" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
