import { Link } from 'react-router';
import { DollarSign, Navigation, Star, Clock, ChevronRight, TrendingUp, Zap } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { MOCK_BOOKINGS, DRIVER_EARNINGS_WEEKLY, formatCurrency } from '../../data/mockData';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { MockMap } from '../../components/MockMap';

export function DriverDashboard() {
  const { user } = useAuth();
  const driverBookings = MOCK_BOOKINGS.filter(b => b.driver_id === 'd1');
  const completed = driverBookings.filter(b => b.status === 'completed').length;
  const totalEarnings = driverBookings.filter(b => b.status === 'completed').reduce((a, b) => a + b.price, 0);
  const weeklyTotal = DRIVER_EARNINGS_WEEKLY.reduce((a, d) => a + d.amount, 0);

  const stats = [
    { label: "Today's Earnings", value: formatCurrency(280), icon: DollarSign, color: 'text-primary', bg: 'bg-primary/10', trend: '+12%' },
    { label: 'Total Rides', value: 342, icon: Navigation, color: 'text-accent', bg: 'bg-accent/10', trend: '+5 today' },
    { label: 'Rating', value: '4.8 ★', icon: Star, color: 'text-yellow-400', bg: 'bg-yellow-400/10', trend: 'Excellent' },
    { label: 'Weekly Earn', value: formatCurrency(weeklyTotal), icon: TrendingUp, color: 'text-emerald-400', bg: 'bg-emerald-400/10', trend: 'This week' },
  ];

  const activeRide = MOCK_BOOKINGS.find(b => b.status === 'in_progress' && b.driver_id === 'd1');

  return (
    <div className="p-6 space-y-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-foreground">Driver Dashboard</h1>
          <p className="text-sm text-muted-foreground">Welcome back, {user?.full_name?.split(' ')[0]}</p>
        </div>
        <img src={user?.profile_image} alt="" className="w-12 h-12 rounded-full object-cover border-2 border-primary/30" />
      </div>

      {/* Active ride alert */}
      {activeRide && (
        <Link to="/driver/active" className="flex items-center justify-between bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-4 hover:bg-emerald-500/15 transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
              <Zap className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <p className="font-black text-emerald-400 text-sm">Active Ride In Progress</p>
              <p className="text-xs text-muted-foreground">Tap to view ride details</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-emerald-400" />
        </Link>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {stats.map(s => (
          <div key={s.label} className="bg-card border border-border rounded-2xl p-4">
            <div className={`w-9 h-9 rounded-xl ${s.bg} flex items-center justify-center mb-2`}>
              <s.icon className={`w-4 h-4 ${s.color}`} />
            </div>
            <p className="font-black text-foreground text-lg">{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className={`text-xs font-bold mt-1 ${s.color}`}>{s.trend}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Earnings chart */}
        <div className="bg-card border border-border rounded-2xl p-5">
          <h3 className="font-black text-foreground text-sm mb-4">Weekly Earnings</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={DRIVER_EARNINGS_WEEKLY} barSize={24}>
              <XAxis dataKey="date" tick={{ fill: '#8888BB', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip
                formatter={(v) => [`GHS ${v}`, 'Earned']}
                contentStyle={{ background: '#141428', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', color: '#F0F0FF', fontSize: '12px' }}
              />
              <Bar dataKey="amount" fill="#FFB800" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Map */}
        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <div className="px-4 pt-4 pb-2">
            <h3 className="font-black text-foreground text-sm">Your Location</h3>
            <p className="text-xs text-muted-foreground">Accra Central area</p>
          </div>
          <MockMap className="h-52" />
        </div>
      </div>

      {/* Recent rides */}
      <div className="bg-card border border-border rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-black text-foreground text-sm">Recent Rides</h3>
          <Link to="/driver/history" className="text-xs text-primary font-bold hover:underline flex items-center gap-1">
            View all <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="space-y-3">
          {driverBookings.filter(b => b.status === 'completed').slice(0, 3).map(b => (
            <div key={b.id} className="flex items-center gap-3 p-3 bg-muted rounded-xl">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Navigation className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-foreground truncate">{b.customer_name}</p>
                <p className="text-xs text-muted-foreground truncate">{b.pickup_location.split(',')[0]} → {b.destination.split(',')[0]}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="font-black text-foreground text-sm">{formatCurrency(b.price)}</p>
                <p className="text-xs text-emerald-400 font-bold">Completed</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
