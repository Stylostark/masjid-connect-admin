import { useEffect, useState } from 'react';
import { api } from '../api/client';

export default function Expenses() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ category: '', amount: '', description: '', receiptUrl: '', spentOn: '' });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  function load() {
    api.getExpenses().then((res) => setList(res.expenses)).catch((e) => setError(e.message));
  }
  useEffect(load, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await api.createExpense({ ...form, amount: parseFloat(form.amount) });
      setForm({ category: '', amount: '', description: '', receiptUrl: '', spentOn: '' });
      load();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function remove(id) {
    if (!confirm('Delete this expense?')) return;
    await api.deleteExpense(id);
    load();
  }

  return (
    <div>
      <h1>Expenses</h1>

      <form className="card" onSubmit={handleSubmit}>
        <h3 style={{ marginTop: 0 }}>Add Expense</h3>
        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{ flex: 1 }}>
            <label>Category</label>
            <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required placeholder="e.g. Electricity" />
          </div>
          <div style={{ flex: 1 }}>
            <label>Amount (₹)</label>
            <input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required />
          </div>
        </div>
        <label>Description</label>
        <textarea rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <label>Receipt Image URL (Cloudinary, optional)</label>
        <input value={form.receiptUrl} onChange={(e) => setForm({ ...form, receiptUrl: e.target.value })} />
        <label>Date Spent</label>
        <input type="date" value={form.spentOn} onChange={(e) => setForm({ ...form, spentOn: e.target.value })} required />
        {error && <p className="error-text">{error}</p>}
        <button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Add Expense'}</button>
      </form>

      <div className="card">
        <table>
          <thead>
            <tr><th>Category</th><th>Amount</th><th>Description</th><th>Date</th><th></th></tr>
          </thead>
          <tbody>
            {list.map((exp) => (
              <tr key={exp.id}>
                <td>{exp.category}</td>
                <td>₹{exp.amount}</td>
                <td>{exp.description || '—'}</td>
                <td>{new Date(exp.spent_on).toLocaleDateString()}</td>
                <td><button className="danger" onClick={() => remove(exp.id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
