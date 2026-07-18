import { useEffect, useState } from 'react';
import { api } from '../api/client';

const FIELDS = ['fajr', 'zuhr', 'asr', 'maghrib', 'isha', 'jumma'];

export default function NamazTimings() {
  const [form, setForm] = useState({ fajr: '', zuhr: '', asr: '', maghrib: '', isha: '', jumma: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.getNamazTimings().then((res) => {
      if (res.timings) {
        const t = res.timings;
        const norm = (v) => (v ? v.slice(0, 5) : '');
        setForm({ fajr: norm(t.fajr), zuhr: norm(t.zuhr), asr: norm(t.asr), maghrib: norm(t.maghrib), isha: norm(t.isha), jumma: norm(t.jumma) });
      }
    }).catch((e) => setError(e.message));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      await api.putNamazTimings(form);
      setSuccess('Timings updated successfully.');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <h1>Namaz Timings</h1>
      <form className="card" onSubmit={handleSubmit} style={{ maxWidth: 400 }}>
        {FIELDS.map((f) => (
          <div key={f}>
            <label style={{ textTransform: 'capitalize' }}>{f}</label>
            <input
              type="time"
              value={form[f]}
              onChange={(e) => setForm({ ...form, [f]: e.target.value })}
              required
            />
          </div>
        ))}
        {error && <p className="error-text">{error}</p>}
        {success && <p style={{ color: '#1b6b34', fontSize: 14 }}>{success}</p>}
        <button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save Timings'}</button>
      </form>
    </div>
  );
}
