import { Navigate } from 'react-router-dom';
import { auth } from '../lib/api.js';

export function RequireAdmin({ children }) {
  if (!auth.isLoggedIn()) return <Navigate to="/admin/login" replace />;
  return children;
}
