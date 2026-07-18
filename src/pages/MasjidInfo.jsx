import { useEffect, useState } from 'react';
import { api } from '../api/client';

export default function MasjidInfo() {
  const [form, setForm] = useState({ name: '', address: '', contactNumber: '', latitude: '', longitude: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.getMasjidInfo().then((res) => {
      if (res.info) {
        const i = res.info;
        setForm({
          name: i.name || '', address: i.address || '', contactNumber: i.contact_number || '',
          latitude: i.latitude ?? '', longitude: i.longitude ?? ''
        });
      }
    }).catch((e) => setError(e.message));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      await api.putMasjidInfo({
        ...form,
        latitude: form.latitude ? parseFloat(form.latitude) : null,
        longitude: form.longitude ? parseFloat(form.longitude) : null
      });
      setSuccess('Masjid info updated.');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  const mapSrc = form.latitude && form.longitude
    ? `https://www.google.com/maps?q=${form.latitude},${form.longitude}&output=embed`
    : null;

  return (
    <div>
      <h1>Masjid Info & Map</h1>
      <form className="card" onSubmit={handleSubmit} style={{ maxWidth: 500 }}>
        <label>Masjid Name</label>
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <label>Address</label>
        <textarea rows={2} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        <label>Contact Number (10-digit, no +91)</label>
        <input
          value={form.contactNumber}
          onChange={(e) => setForm({ ...form, contactNumber: e.target.value.replace(/\D/g, '').slice(0, 10) })}
        />
        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{ flex: 1 }}>
            <label>Latitude</label>
            <input value={form.latitude} onChange={(e) => setForm({ ...form, latitude: e.target.value })} placeholder="e.g. 28.6139" />
          </div>
          <div style={{ flex: 1 }}>
            <label>Longitude</label>
            <input value={form.longitude} onChange={(e) => setForm({ ...form, longitude: e.target.value })} placeholder="e.g. 77.2090" />
          </div>
        </div>
        <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
          Tip: open Google Maps, right-click the masjid's exact pin, and copy the lat/lng shown at the top of the context menu.
        </p>
        {error && <p className="error-text">{error}</p>}
        {success && <p style={{ color: '#1b6b34', fontSize: 14 }}>{success}</p>}
        <button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save Location'}</button>
      </form>

      {mapSrc && (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <iframe title="Masjid location" src={mapSrc} width="100%" height="300" style={{ border: 0 }} />
        </div>
      )}
    </div>
  );
}
