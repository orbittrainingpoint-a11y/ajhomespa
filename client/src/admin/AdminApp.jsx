import { Routes, Route, Navigate } from 'react-router-dom';
import { RequireAdmin } from './RequireAdmin.jsx';
import Login from './Login.jsx';
import AdminLayout from './AdminLayout.jsx';
import Dashboard from './Dashboard.jsx';
import ContentEditor from './ContentEditor.jsx';
import LinksEditor from './LinksEditor.jsx';
import ServicesAdmin from './ServicesAdmin.jsx';
import BookingsAdmin from './BookingsAdmin.jsx';
import ContactsAdmin from './ContactsAdmin.jsx';
import MediaLibraryPage from './MediaLibraryPage.jsx';
import ImagesEditor from './ImagesEditor.jsx';
import BlogAdmin from './BlogAdmin.jsx';

export default function AdminApp() {
  return (
    <Routes>
      <Route path="/admin/login" element={<Login />} />
      <Route
        path="/admin"
        element={
          <RequireAdmin>
            <AdminLayout />
          </RequireAdmin>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="home" element={<ContentEditor pageKey="home" />} />
        <Route path="about" element={<ContentEditor pageKey="about" />} />
        <Route path="contact-page" element={<ContentEditor pageKey="contact" />} />
        <Route path="services-page" element={<ContentEditor pageKey="services" />} />
        <Route path="links" element={<LinksEditor />} />
        <Route path="services" element={<ServicesAdmin />} />
        <Route path="bookings" element={<BookingsAdmin />} />
        <Route path="contact-requests" element={<ContactsAdmin />} />
        <Route path="media" element={<MediaLibraryPage />} />
        <Route path="images" element={<ImagesEditor />} />
        <Route path="blog" element={<BlogAdmin />} />
      </Route>
      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  );
}
