import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/announcements', label: 'Announcements' },
  { to: '/namaz-timings', label: 'Namaz Timings' },
  { to: '/masjid-info', label: 'Masjid Info & Map' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/donations', label: 'Donations' },
  { to: '/expenses', label: 'Expenses' }
];

export default function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <aside className="sidebar">
      <h2>Doctor Para Jame Masjid</h2>
      {links.map((l) => (
        <NavLink key={l.to} to={l.to} end={l.to === '/'}>
          {l.label}
        </NavLink>
      ))}
      <div style={{ marginTop: 20, padding: '0 20px' }}>
        <button
          className="secondary"
          onClick={() => { logout(); navigate('/login'); }}
          style={{ width: '100%' }}
        >
          Logout
        </button>
      </div>
      <div className="sidebar-footer">Developed by Stylo Stark</div>
    </aside>
  );
}
