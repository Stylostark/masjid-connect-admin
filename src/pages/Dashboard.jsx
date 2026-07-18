import { useEffect, useState } from 'react';
import { api } from '../api/client';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.dashboardStats().then((res) => setStats(res.stats)).catch((e) => setError(e.message));
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>
      {error && <p className="error-text">{error}</p>}
      {stats && (
        <div className="stat-grid">
          <div className="stat-card">
            <div className="value">₹{stats.totalDonations.toFixed(0)}</div>
            <div className="label">Total Donations</div>
          </div>
          <div className="stat-card">
            <div className="value">₹{stats.totalExpenses.toFixed(0)}</div>
            <div className="label">Total Expenses</div>
          </div>
          <div className="stat-card">
            <div className="value">₹{stats.balance.toFixed(0)}</div>
            <div className="label">Available Balance</div>
          </div>
          <div className="stat-card">
            <div className="value">{stats.pendingAdmissionsCount}</div>
            <div className="label">Pending Admissions</div>
          </div>
        </div>
      )}
    </div>
  );
}
