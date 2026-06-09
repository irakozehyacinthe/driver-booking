import { Link } from 'react-router';
import { MapPin, Clock, Star, CreditCard, Navigation, ChevronRight, TrendingUp } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { MOCK_BOOKINGS, MOCK_NOTIFICATIONS, formatCurrency, formatDate, statusColor, vehicleTypeIcon } from '../../data/mockData';
import { MockMap } from '../../components/MockMap';

export function CustomerDashboard() {
  const { user } = useAuth();
  const myBookings = MOCK_BOOKINGS.filter(b => b.customer_id === 'u1');
  const recent = myBookings.slice(0, 3);
  const unread = MOCK_NOTIFICATIONS.filter(n => n.user_id === 'u1' && n.status === 'unread').length;
  const completed = myBookings.filter(b => b.status === 'completed').length;
  const totalSpent = myBookings.filter(b => b.status === 'completed').reduce((a, b) => a + b.price, 0);

  const quickStats = [
    { label: 'Total Rides', value: completed, icon: Navigation, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Total Spent', value: formatCurrency(totalSpent), icon: CreditCard, color: 'text-accent', bg: 'bg-accent/10' },
    { label: 'Unread Alerts', value: unread, icon: Clock, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
    { label: 'Avg. Rating', value: '5.0 ★', icon: Star, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
  ];

  return (
    <div className="p-6 space-y-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-foreground">Good morning, {user?.full_name?.split(' ')[0]} 👋</h1>
          <p className="text-sm text-muted-foreground">Where are you headed today?</p>
        </div>
        <img src={user?.profile_image} alt={user?.full_name} className="w-12 h-12 rounded-full object-cover border-2 border-primary/30" />
      </div>

      {/* Book Now CTA */}
      <Link to="/customer/book" className="block bg-primary rounded-2xl p-5 relative overflow-hidden group hover:bg-primary/90 transition-all">
        <div className="relative z-10">
          <p className="text-primary-foreground/80 text-sm font-semibold mb-1">Ready to go?</p>
          <h2 className="text-primary-foreground font-black text-xl mb-3">Book a Ride Now</h2>
          <div className="flex items-center gap-2 bg-black/20 rounded-xl px-4 py-2.5 max-w-xs">
            <MapPin className="w-4 h-4 text-primary-foreground/70 flex-shrink-0" />
            <span className="text-primary-foreground/70 text-sm">Enter your destination...</span>
          </div>
        </div>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-6xl opacity-20 group-hover:opacity-30 transition-opacity">🚗</div>
      </Link>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {quickStats.map(s => (
          <div key={s.label} className="bg-card border border-border rounded-2xl p-4">
            <div className={`w-9 h-9 rounded-xl ${s.bg} flex items-center justify-center mb-3`}>
              <s.icon className={`w-4 h-4 ${s.color}`} />
            </div>
            <p className="text-lg font-black text-foreground">{s.value}</p>
            <p className="text-xs text-muted-foreground font-semibold">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Map */}
        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-4 pt-4 pb-2">
            <h3 className="font-black text-foreground text-sm">Nearby Drivers</h3>
            <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              4 available
            </span>
          </div>
          <MockMap className="h-56" />
        </div>

        {/* Recent bookings */}
        <div className="bg-card border border-border rounded-2xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-black text-foreground text-sm">Recent Rides</h3>
            <Link to="/customer/history" className="text-xs text-primary font-bold hover:underline flex items-center gap-1">
              View all <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {recent.map(b => (
              <div key={b.id} className="flex items-center gap-3 p-3 bg-muted rounded-xl">
                <div className="text-2xl flex-shrink-0">{vehicleTypeIcon[b.vehicle_type]}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-foreground truncate">{b.destination.split(',')[0]}</p>
                  <p className="text-xs text-muted-foreground">{formatDate(b.booking_date)}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-black text-foreground">{formatCurrency(b.price)}</p>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${statusColor[b.status]}`}>
                    {b.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="font-black text-foreground text-sm mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { to: '/customer/book', label: 'Book Ride', icon: MapPin, color: 'bg-primary/10 text-primary' },
            { to: '/customer/history', label: 'Ride History', icon: Clock, color: 'bg-accent/10 text-accent' },
            { to: '/customer/payments', label: 'Payments', icon: CreditCard, color: 'bg-emerald-400/10 text-emerald-400' },
            { to: '/customer/profile', label: 'My Profile', icon: Star, color: 'bg-purple-500/10 text-purple-400' },
          ].map(a => (
            <Link key={a.to} to={a.to} className="bg-card border border-border rounded-2xl p-4 flex flex-col items-center gap-2 hover:border-primary/30 transition-colors text-center group">
              <div className={`w-10 h-10 rounded-xl ${a.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <a.icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-foreground">{a.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
