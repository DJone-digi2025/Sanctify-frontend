import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LoadingScreen from '../components/LoadingScreen';
import ProtectedRoute from './ProtectedRoute';
import { ROUTES } from '../constants/routes';

// Layouts
const DashboardLayout = lazy(() => import('../layouts/DashboardLayout'));
const AuthLayout = lazy(() => import('../layouts/AuthLayout'));

// Pages (Lazy loaded from modules domain paths)
const Dashboard = lazy(() => import('../pages/dashboard/Dashboard'));
const Media = lazy(() => import('../modules/media/pages/Media'));
const Gallery = lazy(() => import('../modules/gallery/pages/Gallery'));
const Members = lazy(() => import('../modules/members/pages/Members'));
const Announcements = lazy(() => import('../modules/announcements/pages/Announcements'));
const Sacraments = lazy(() => import('../modules/sacraments/pages/Sacraments'));
const SundaySchool = lazy(() => import('../modules/sunday-school/pages/SundaySchool'));
const Assets = lazy(() => import('../modules/assets/pages/Assets'));
const Finance = lazy(() => import('../modules/finance/pages/Finance'));
const Login = lazy(() => import('../pages/auth/Login'));
const Register = lazy(() => import('../pages/auth/Register'));

export const AppRoutes: React.FC = () => {
  return (
    <Suspense fallback={<LoadingScreen message="Loading page assets..." fullscreen={true} />}>
      <Routes>
        {/* Auth Layout Routes */}
        <Route element={<AuthLayout />}>
          <Route path={ROUTES.LOGIN} element={<Login />} />
          <Route path={ROUTES.REGISTER} element={<Register />} />
        </Route>

        {/* Dashboard Shell Protected Routes */}
        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
          <Route path={ROUTES.MEDIA} element={<Media />} />
          <Route path={ROUTES.GALLERY} element={<Gallery />} />
          <Route path={ROUTES.MEMBERS} element={<Members />} />
          <Route path={ROUTES.ANNOUNCEMENTS} element={<Announcements />} />
          <Route path={ROUTES.SACRAMENTS} element={<Sacraments />} />
          <Route path={ROUTES.SUNDAY_SCHOOL} element={<SundaySchool />} />
          <Route path={ROUTES.ASSETS} element={<Assets />} />
          <Route path={ROUTES.FINANCE} element={<Finance />} />
        </Route>

        {/* Catch-all Redirect */}
        <Route path="*" element={<Navigate to={ROUTES.DASHBOARD} replace />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
