import { useState } from 'react';
import '../styles/Admin.css';

const API = `${import.meta.env.VITE_API_URL}/api/admin/messages`;

export default function Admin() {
  const [key, setKey] = useState('');
  const [messages, setMessages] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const request = async (url, method = 'GET') => {
    setBusy(true);
    setError('');
    try {
      const res = await fetch(url, { method, headers: { 'x-admin-key': key } });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || 'Request failed.');
      return data;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setBusy(false);
    }
  };

  const load = async (e) => {
    e?.preventDefault();
    const data = await request(API);
    if (data) setMessages(data.messages);
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this message permanently?')) return;
    const data = await request(`${API}/${id}`, 'DELETE');
    if (data) setMessages((prev) => prev.filter((m) => m._id !== id));
  };

  return (
    <main className="admin">
      <div className="admin-inner">
        <h1>Messages</h1>
        {error && <p className="admin-error" role="alert">{error}</p>}

        {messages === null ? (
          <form className="admin-login" onSubmit={load}>
            <input
              type="password"
              aria-label="Admin password"
              placeholder="Admin password"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              required
            />
            <button disabled={busy}>{busy ? 'Loading…' : 'Open'}</button>
          </form>
        ) : (
          <>
            <button onClick={load} disabled={busy}>Refresh</button>
            {messages.length === 0 && <p>No messages yet.</p>}
            {messages.map((m) => (
              <article className="admin-card" key={m._id}>
                <h2>{m.name}</h2>
                <a href={`mailto:${m.email}`}>{m.email}</a>
                <p>{m.message}</p>
                {m.createdAt && <small>{new Date(m.createdAt).toLocaleString()}</small>}
                <button onClick={() => remove(m._id)} disabled={busy}>Delete</button>
              </article>
            ))}
          </>
        )}
      </div>
    </main>
  );
}