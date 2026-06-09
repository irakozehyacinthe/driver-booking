import { Link, useLocation, Outlet, useNavigate } from 'react-router';
import { Car, LayoutDashboard, Navigation, Clock, DollarSign, Bell, User, LogOut, ChevronRight, Wifi, WifiOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';

const navItems = [
  { to: '/driver', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { to: '/driver/requests', label: 'Ride Requests', icon: Navigation },
  { to: '/driver/active', label: 'Active Ride', icon: Car },
  { to: '/driver/history', label: 'Ride History', icon: Clock },
  { to: '/driver/earnings', label: 'Earnings', icon: DollarSign },
  { to: '/driver/notifications', label: 'Notifications', icon: Bell },
  { to: '/driver/profile', label: 'Profile', icon: User },
];

export function DriverLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(true);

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
          <p className="text-xs text-muted-foreground -mt-0.5">Driver Portal</p>
        </div>
      </div>

      {/* Online toggle */}
      <div className="px-4 py-3 border-b border-sidebar-border">
        <div className="flex items-center justify-between bg-muted rounded-xl p-3">
          <div className="flex items-center gap-2">
            {isOnline ? <Wifi className="w-4 h-4 text-emerald-400" /> : <WifiOff className="w-4 h-4 text-muted-foreground" />}
            <span className={`text-sm font-bold ${isOnline ? 'text-emerald-400' : 'text-muted-foreground'}`}>
              {isOnline ? 'Online' : 'Offline'}
            </span>
          </div>
          <button
            onClick={() => setIsOnline(!isOnline)}
            className={`relative w-11 h-6 rounded-full transition-colors ${isOnline ? 'bg-emerald-500' : 'bg-muted-foreground/30'}`}
          >
            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${isOnline ? 'translate-x-6' : 'translate-x-1'}`} />
          </button>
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
                {item.label}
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
            <div className="flex items-center gap-1">
              <span className="text-xs text-primary">★ 4.8</span>
              <span className="text-xs text-muted-foreground">• 342 rides</span>
            </div>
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
      <div className="hidden md:flex flex-col w-60 flex-shrink-0">
        <Sidebar />
      </div>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="fixed inset-0 bg-black/60" onClick={() => setSidebarOpen(false)} />
          <div className="relative w-64 h-full flex flex-col">
            <Sidebar />
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="md:hidden flex items-center gap-3 px-4 py-3 border-b border-border bg-card">
          <button onClick={() => setSidebarOpen(true)} className="p-1.5 rounded-lg text-muted-foreground hover:bg-muted">
            <ChevronRight className="w-5 h-5" />
          </button>
          <span className="font-black text-foreground text-sm">EMAGINE <span className="text-primary">DRIVIN</span></span>
          <div className={`ml-auto flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-bold ${isOnline ? 'bg-emerald-500/20 text-emerald-400' : 'bg-muted text-muted-foreground'}`}>
            <div className={`w-1.5 h-1.5 rounded-full ${isOnline ? 'bg-emerald-400' : 'bg-muted-foreground'}`} />
            {isOnline ? 'Online' : 'Offline'}
          </div>
        </header>
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
