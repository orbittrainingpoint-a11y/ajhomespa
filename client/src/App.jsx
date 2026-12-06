import { useLocation } from 'react-router-dom';
import PublicSite from './PublicSite.jsx';
import AdminApp from './admin/AdminApp.jsx';

export default function App() {
  const location = useLocation();
  return location.pathname.startsWith('/admin') ? <AdminApp /> : <PublicSite />;
}
