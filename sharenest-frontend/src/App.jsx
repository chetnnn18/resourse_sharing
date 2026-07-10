import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './index.css';

import { AuthProvider }   from './context/AuthContext';
import ProtectedRoute     from './components/ProtectedRoute';
import PublicLayout       from './layouts/PublicLayout';
import DashboardLayout    from './layouts/DashboardLayout';

import LandingPage        from './pages/public/LandingPage';
import LoginPage          from './pages/public/LoginPage';
import RegisterPage       from './pages/public/RegisterPage';
import BrowsePage         from './pages/public/BrowsePage';
import ResourceDetailPage from './pages/public/ResourceDetailPage';

import DashboardOverview  from './pages/dashboard/DashboardOverview';
import MyResources        from './pages/dashboard/MyResources';
import MyBorrowRequests   from './pages/dashboard/MyBorrowRequests';
import MyBorrowedItems    from './pages/dashboard/MyBorrowedItems';
import ProfilePage        from './pages/dashboard/ProfilePage';

import AdminDashboard     from './pages/admin/AdminDashboard';
import ManageUsers        from './pages/admin/ManageUsers';
import ManageResources    from './pages/admin/ManageResources';
import ManageRequests     from './pages/admin/ManageRequests';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* ── Public ── */}
          <Route element={<PublicLayout />}>
            <Route path="/"              element={<LandingPage />} />
            <Route path="/browse"        element={<BrowsePage />} />
            <Route path="/resources/:id" element={<ResourceDetailPage />} />
            <Route path="/login"         element={<LoginPage />} />
            <Route path="/register"      element={<RegisterPage />} />
          </Route>

          {/* ── User Dashboard ── */}
          <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
            <Route path="/dashboard"                 element={<DashboardOverview />} />
            <Route path="/dashboard/my-resources"    element={<MyResources />} />
            <Route path="/dashboard/requests"        element={<MyBorrowRequests />} />
            <Route path="/dashboard/borrowed"        element={<MyBorrowedItems />} />
            <Route path="/dashboard/profile"         element={<ProfilePage />} />
          </Route>

          {/* ── Admin ── */}
          <Route element={<ProtectedRoute adminOnly><DashboardLayout /></ProtectedRoute>}>
            <Route path="/admin"           element={<AdminDashboard />} />
            <Route path="/admin/users"     element={<ManageUsers />} />
            <Route path="/admin/resources" element={<ManageResources />} />
            <Route path="/admin/requests"  element={<ManageRequests />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <ToastContainer position="top-right" autoClose={3500} newestOnTop theme="light" limit={4} />
      </AuthProvider>
    </BrowserRouter>
  );
}
