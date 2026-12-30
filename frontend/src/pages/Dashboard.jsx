import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from '../api.js';
import StatCard from '../components/StatCard.jsx';
import AssignmentForm from '../components/AssignmentForm.jsx';
import AssignmentCard from '../components/AssignmentCard.jsx';

export default function Dashboard({ user, onLogout }) {
  const [data, setData] = useState({ items: [], stats: { total: 0, pending: 0, completed: 0 } });
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [editing, setEditing] = useState(null); // null = closed, {} = new
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const latest = useRef(0);

  const load = useCallback(async () => {
    const id = ++latest.current; // ignore responses from older searches
    try {
      const result = await api(`/assignments?${new URLSearchParams({ search, status })}`);
      if (id === latest.current) { setData(result); setError(''); }
    } catch (err) {
      if (id === latest.current) setError(err.message);
    } finally {
      if (id === latest.current) setLoading(false);
    }
  }, [search, status]);

  useEffect(() => {
    const timer = setTimeout(load, 300); // debounce typing
    return () => clearTimeout(timer);
  }, [load]);

  async function save(values) {
    const path = editing._id ? `/assignments/${editing._id}` : '/assignments';
    await api(path, { method: editing._id ? 'PUT' : 'POST', body: values });
    setEditing(null);
    await load();
  }

  async function change(item, options) {
    try {
      await api(`/assignments/${item._id}`, options);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="container">
      <header>
        <div><h1>My assignments</h1><p>Signed in as {user.name}</p></div>
        <button className="secondary" onClick={onLogout}>Log out</button>
      </header>

      <section className="stats">
        <StatCard label="Total" value={data.stats.total} />
        <StatCard label="Pending" value={data.stats.pending} />
        <StatCard label="Completed" value={data.stats.completed} />
      </section>

      <div className="toolbar">
        <input type="search" aria-label="Search" placeholder="Search title or subject"
          value={search} onChange={(e) => setSearch(e.target.value)} />
        <select aria-label="Status" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
        <button onClick={() => setEditing({})}>Add assignment</button>
      </div>

      {editing && (
        <AssignmentForm key={editing._id || 'new'} initial={editing}
          onSave={save} onCancel={() => setEditing(null)} />
      )}
      {error && <p className="error" role="alert">{error}</p>}

      {loading ? <p>Loading assignments…</p> : data.items.length === 0 ? (
        <p>No assignments found. Add one or change your search.</p>
      ) : (
        data.items.map((item) => (
          <AssignmentCard key={item._id} item={item}
            onToggle={() => change(item, { method: 'PUT', body: { completed: !item.completed } })}
            onEdit={() => { setEditing(item); window.scrollTo(0, 0); }}
            onDelete={() => window.confirm(`Delete "${item.title}"?`) && change(item, { method: 'DELETE' })} />
        ))
      )}
    </main>
  );
}
