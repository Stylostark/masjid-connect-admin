import { useEffect, useState } from 'react';
import { api } from '../api/client';

function toCsv(rows) {
  const header = ['ID', 'Donor', 'Amount', 'Status', 'Date'];
  const lines = rows.map((r) => [
    r.id,
    r.is_anonymous ? 'Anonymous' : (r.donor_name || ''),
    r.amount,
    r.payment_status,
    r.created_at ? new Date(r.created_at).toLocaleDateString() : ''
  ].join(','));
  return [header.join(','), ...lines].join('\n');
}

export default function Donations() {
  const [list, setList] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.getDonations().then((res) => setList(res.donations)).catch((e) => setError(e.message));
  }, []);

  function exportCsv() {
    const blob = new Blob([toCsv(list)], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'donations.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Donations</h1>
        <button className="secondary" onClick={exportCsv} disabled={list.length === 0}>Export CSV</button>
      </div>
      {error && <p className="error-text">{error}</p>}
      <div className="card">
        <table>
          <thead>
            <tr><th>Donor</th><th>Amount</th><th>Status</th><th>Date</th></tr>
          </thead>
          <tbody>
            {list.map((d) => (
              <tr key={d.id}>
                <td>{d.is_anonymous ? 'Anonymous' : (d.donor_name || '—')}</td>
                <td>₹{d.amount}</td>
                <td><span className={`badge ${d.payment_status}`}>{d.payment_status}</span></td>
                <td>{d.created_at ? new Date(d.created_at).toLocaleDateString() : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
