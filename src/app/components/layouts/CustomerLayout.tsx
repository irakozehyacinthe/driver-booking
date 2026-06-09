import { Link, useLocation, Outlet, useNavigate } from 'react-router';
import { Car, LayoutDashboard, MapPin, Clock, CreditCard, Bell, Settings, User, LogOut, ChevronRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';
import { MOCK_NOTIFICATIONS } from '../../data/mockData';

const navItems = [
  { to: '/customer', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { to: '/customer/book', label: 'Book Ride', icon: MapPin },
  { to: '/customer/history', label: 'Ride History', icon: Clock },
  { to: '/customer/payments', label: 'Payments', icon: CreditCard },
  { to: '/customer/notifications', label: 'Notifications', icon: Bell },
  { to: '/customer/profile', label: 'Profile', icon: User },
];

export function CustomerLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const unread = MOCK_NOTIFICATIONS.filter(n => n.user_id === 'u1' && n.status === 'unread').length;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (to: string, exact?: boolean) => {
    if (exact) return location.pathname === to;
    return location.pathname.startsWith(to);
  };

  const Sidebar = () => (
    <aside className="flex flex-col h-full bg-sidebar border-r border-sidebar-border">
      <div className="flex items-center gap-2 px-5 py-4 border-b border-sidebar-border">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
          <Car className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <span className="font-black text-sidebar-foreground text-sm">EMAGINE <span className="text-primary">DRIVIN</span></span>
          <p className="text-xs text-muted-foreground -mt-0.5">Customer</p>
        </div>
      </div>

      <nav className="flex-1 py-4 px-3 overflow-y-auto">
        <ul className="space-y-1">
          {navItems.map(item => (
            <li key={item.to}>
              <Link
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  isActive(item.to, item.exact)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent'
                }`}
              >
                <item.icon className="w-4 h-4 flex-shrink-0" />
                <span className="flex-1">{item.label}</span>
                {item.label === 'Notifications' && unread > 0 && (
                  <span className="w-5 h-5 rounded-full bg-destructive text-white text-xs flex items-center justify-center font-bold">{unread}</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="px-3 py-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 px-3 py-2 mb-2">
          <img src={user?.profile_image} alt={user?.full_name} className="w-8 h-8 rounded-full object-cover border-2 border-primary/30" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-sidebar-foreground truncate">{user?.full_name}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-semibold text-destructive hover:bg-destructive/10 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </aside>
  );

  return (
    <div className="flex h-screen bg-background overflow-hidden" style={{ fontFamily: 'Nunito, sans-serif' }}>
      {/* Desktop sidebar */}
      <div className="hidden md:flex flex-col w-60 flex-shrink-0">
        <Sidebar />
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="fixed inset-0 bg-black/60" onClick={() => setSidebarOpen(false)} />
          <div className="relative w-64 h-full flex flex-col">
            <Sidebar />
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="md:hidden flex items-center gap-3 px-4 py-3 border-b border-border bg-card">
          <button onClick={() => setSidebarOpen(true)} className="p-1.5 rounded-lg text-muted-foreground hover:bg-muted">
            <ChevronRight className="w-5 h-5" />
          </button>
          <span className="font-black text-foreground text-sm">EMAGINE <span className="text-primary">DRIVIN</span></span>
        </header>
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
