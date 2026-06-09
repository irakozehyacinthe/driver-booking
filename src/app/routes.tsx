import { createBrowserRouter, Navigate } from 'react-router';
import { PublicLayout } from './components/layouts/PublicLayout';
import { CustomerLayout } from './components/layouts/CustomerLayout';
import { DriverLayout } from './components/layouts/DriverLayout';
import { AdminLayout } from './components/layouts/AdminLayout';

// Public pages
import { HomePage } from './pages/public/HomePage';
import { LoginPage } from './pages/public/LoginPage';
import { RegisterPage } from './pages/public/RegisterPage';
import { ForgotPasswordPage } from './pages/public/ForgotPasswordPage';

// Customer pages
import { CustomerDashboard } from './pages/customer/CustomerDashboard';
import { BookRidePage } from './pages/customer/BookRidePage';
import { RideHistoryPage } from './pages/customer/RideHistoryPage';
import { PaymentHistoryPage } from './pages/customer/PaymentHistoryPage';
import { NotificationsPage } from './pages/customer/NotificationsPage';
import { CustomerProfilePage } from './pages/customer/CustomerProfilePage';

// Driver pages
import { DriverDashboard } from './pages/driver/DriverDashboard';
import { RideRequestsPage } from './pages/driver/RideRequestsPage';
import { ActiveRidePage } from './pages/driver/ActiveRidePage';
import { DriverHistoryPage } from './pages/driver/DriverHistoryPage';
import { EarningsPage } from './pages/driver/EarningsPage';
import { DriverNotificationsPage } from './pages/driver/DriverNotificationsPage';
import { DriverProfilePage } from './pages/driver/DriverProfilePage';

// Admin pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { UsersPage } from './pages/admin/UsersPage';
import { DriversPage } from './pages/admin/DriversPage';
import { BookingsPage } from './pages/admin/BookingsPage';
import { PaymentsPage } from './pages/admin/PaymentsPage';
import { ReportsPage } from './pages/admin/ReportsPage';

function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center text-center p-4">
      <div>
        <div className="text-8xl font-black text-primary mb-4">404</div>
        <h1 className="text-2xl font-black text-foreground mb-2">Page Not Found</h1>
        <p className="text-muted-foreground mb-6">The page you're looking for doesn't exist.</p>
        <a href="/" className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-bold hover:bg-primary/90 transition-colors">
          Go Home
        </a>
      </div>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    Component: PublicLayout,
    children: [
      { index: true, Component: HomePage },
      { path: 'about', Component: HomePage },
      { path: 'services', Component: HomePage },
      { path: 'contact', Component: HomePage },
    ],
  },
  { path: 'login', Component: LoginPage },
  { path: 'register', Component: RegisterPage },
  { path: 'forgot-password', Component: ForgotPasswordPage },
  {
    path: 'customer',
    Component: CustomerLayout,
    children: [
      { index: true, Component: CustomerDashboard },
      { path: 'book', Component: BookRidePage },
      { path: 'history', Component: RideHistoryPage },
      { path: 'payments', Component: PaymentHistoryPage },
      { path: 'notifications', Component: NotificationsPage },
      { path: 'profile', Component: CustomerProfilePage },
    ],
  },
  {
    path: 'driver',
    Component: DriverLayout,
    children: [
      { index: true, Component: DriverDashboard },
      { path: 'requests', Component: RideRequestsPage },
      { path: 'active', Component: ActiveRidePage },
      { path: 'history', Component: DriverHistoryPage },
      { path: 'earnings', Component: EarningsPage },
      { path: 'notifications', Component: DriverNotificationsPage },
      { path: 'profile', Component: DriverProfilePage },
    ],
  },
  {
    path: 'admin',
    Component: AdminLayout,
    children: [
      { index: true, Component: AdminDashboard },
      { path: 'users', Component: UsersPage },
      { path: 'drivers', Component: DriversPage },
      { path: 'bookings', Component: BookingsPage },
      { path: 'payments', Component: PaymentsPage },
      { path: 'reports', Component: ReportsPage },
    ],
  },
  { path: '*', Component: NotFound },
]);
