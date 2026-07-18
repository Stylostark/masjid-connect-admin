import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Announcements from './pages/Announcements';
import NamazTimings from './pages/NamazTimings';
import MasjidInfo from './pages/MasjidInfo';
import Admissions from './pages/Admissions';
import Donations from './pages/Donations';
import Expenses from './pages/Expenses';

function ProtectedLayout({ children }) {
  const { user, loading } = useAuth();

  if (loading) return <p style={{ padding: 40 }}>Loading…</p>;
  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">{children}</main>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<ProtectedLayout><Dashboard /></ProtectedLayout>} />
      <Route path="/announcements" element={<ProtectedLayout><Announcements /></ProtectedLayout>} />
      <Route path="/namaz-timings" element={<ProtectedLayout><NamazTimings /></ProtectedLayout>} />
      <Route path="/masjid-info" element={<ProtectedLayout><MasjidInfo /></ProtectedLayout>} />
      <Route path="/admissions" element={<ProtectedLayout><Admissions /></ProtectedLayout>} />
      <Route path="/donations" element={<ProtectedLayout><Donations /></ProtectedLayout>} />
      <Route path="/expenses" element={<ProtectedLayout><Expenses /></ProtectedLayout>} />
    </Routes>
  );
}
