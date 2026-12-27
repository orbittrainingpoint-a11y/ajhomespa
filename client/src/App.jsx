import { useLocation } from 'react-router-dom';
import PublicSite from './PublicSite.jsx';
import AdminApp from './admin/AdminApp.jsx';
import LandingHomeMassage from './pages/LandingHomeMassage.jsx';

export default function App() {
  const location = useLocation();
  if (location.pathname.startsWith('/admin')) return <AdminApp />;
  if (location.pathname === '/book-home-massage-dubai') return <LandingHomeMassage />;
  return <PublicSite />;
}
