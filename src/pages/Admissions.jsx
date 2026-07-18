import { useEffect, useState } from 'react';
import { api } from '../api/client';

export default function Admissions() {
  const [list, setList] = useState([]);
  const [filter, setFilter] = useState('');
  const [error, setError] = useState('');
  const [noteDrafts, setNoteDrafts] = useState({});

  function load() {
    api.getAdmissions(filter || undefined).then((res) => setList(res.admissions)).catch((e) => setError(e.message));
  }
  useEffect(load, [filter]);

  async function review(id, status) {
    try {
      await api.reviewAdmission(id, { status, adminNote: noteDrafts[id] });
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <h1>Admissions</h1>

      <div style={{ marginBottom: 16 }}>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} style={{ maxWidth: 200 }}>
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="accepted">Accepted</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {error && <p className="error-text">{error}</p>}

      {list.map((a) => (
        <div className="card" key={a.id}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <h3 style={{ margin: 0 }}>{a.student_name} (age {a.student_age})</h3>
            <span className={`badge ${a.status}`}>{a.status}</span>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
            Father: {a.father_name} · Mother: {a.mother_name}
          </p>
          <p style={{ fontSize: 14 }}>
            <strong>Mobile Number:</strong> +91 {a.mobile_number} &nbsp;|&nbsp;
            <strong>Email Address:</strong> {a.email}
          </p>
          <p style={{ fontSize: 14 }}>{a.address}</p>
          <p style={{ fontSize: 14 }}>
            Token: {a.token_id || '—'} · Payment: <span className={`badge ${a.payment_status}`}>{a.payment_status}</span>
          </p>
          <textarea
            rows={2}
            placeholder="Admin note (optional)"
            defaultValue={a.admin_note || ''}
            onChange={(e) => setNoteDrafts({ ...noteDrafts, [a.id]: e.target.value })}
          />
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => review(a.id, 'accepted')} disabled={a.status === 'accepted'}>Accept</button>
            <button className="danger" onClick={() => review(a.id, 'rejected')} disabled={a.status === 'rejected'}>Reject</button>
          </div>
        </div>
      ))}
      {list.length === 0 && <p>No admissions found.</p>}
    </div>
  );
}
