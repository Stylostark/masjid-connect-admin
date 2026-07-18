import { useEffect, useState } from 'react';
import { api } from '../api/client';

export default function Announcements() {
  const [list, setList] = useState([]);
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isEmergency, setIsEmergency] = useState(false);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  function load() {
    api.getAnnouncements().then((res) => setList(res.announcements)).catch((e) => setError(e.message));
  }
  useEffect(load, []);

  async function handleCreate(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await api.createAnnouncement({ title, message, imageUrl: imageUrl || undefined, isEmergency });
      setTitle(''); setMessage(''); setImageUrl(''); setIsEmergency(false);
      load();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(a) {
    await api.updateAnnouncement(a.id, { isActive: !a.is_active });
    load();
  }

  async function remove(id) {
    if (!confirm('Delete this announcement?')) return;
    await api.deleteAnnouncement(id);
    load();
  }

  return (
    <div>
      <h1>Announcements</h1>

      <form className="card" onSubmit={handleCreate}>
        <h3 style={{ marginTop: 0 }}>New Announcement</h3>
        <label>Title</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        <label>Message</label>
        <textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} required />
        <label>Image URL (Cloudinary, optional)</label>
        <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://res.cloudinary.com/..." />
        <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <input type="checkbox" style={{ width: 'auto' }} checked={isEmergency} onChange={(e) => setIsEmergency(e.target.checked)} />
          Mark as Emergency
        </label>
        {error && <p className="error-text">{error}</p>}
        <button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Publish'}</button>
      </form>

      <div className="card">
        <table>
          <thead>
            <tr><th>Title</th><th>Emergency</th><th>Active</th><th>Created</th><th></th></tr>
          </thead>
          <tbody>
            {list.map((a) => (
              <tr key={a.id}>
                <td>{a.title}</td>
                <td>{a.is_emergency ? '🚨 Yes' : 'No'}</td>
                <td>{a.is_active ? 'Active' : 'Hidden'}</td>
                <td>{new Date(a.created_at).toLocaleDateString()}</td>
                <td style={{ display: 'flex', gap: 8 }}>
                  <button className="secondary" onClick={() => toggleActive(a)}>
                    {a.is_active ? 'Hide' : 'Show'}
                  </button>
                  <button className="danger" onClick={() => remove(a.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
