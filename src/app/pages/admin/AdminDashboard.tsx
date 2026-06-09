import { Users, Truck, BookOpen, DollarSign, TrendingUp, Activity, AlertCircle } from 'lucide-react';
import { MOCK_USERS, MOCK_DRIVERS, MOCK_BOOKINGS, MOCK_PAYMENTS, MONTHLY_REVENUE, VEHICLE_TYPE_DATA, formatCurrency } from '../../data/mockData';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, PieChart, Pie, Cell, Legend, LineChart, Line, CartesianGrid } from 'recharts';

export function AdminDashboard() {
  const totalRevenue = MOCK_PAYMENTS.filter(p => p.payment_status === 'paid').reduce((a, p) => a + p.amount, 0);
  const activeDrivers = MOCK_DRIVERS.filter(d => d.status === 'approved').length;
  const onlineDrivers = MOCK_DRIVERS.filter(d => d.is_online).length;
  const pendingApprovals = MOCK_DRIVERS.filter(d => d.status === 'pending').length;

  const kpis = [
    { label: 'Total Users', value: MOCK_USERS.length, icon: Users, color: 'text-primary', bg: 'bg-primary/10', change: '+12 this week' },
    { label: 'Total Drivers', value: MOCK_DRIVERS.length, icon: Truck, color: 'text-accent', bg: 'bg-accent/10', change: `${onlineDrivers} online now` },
    { label: 'Total Bookings', value: MOCK_BOOKINGS.length, icon: BookOpen, color: 'text-purple-400', bg: 'bg-purple-400/10', change: '+3 today' },
    { label: 'Total Revenue', value: formatCurrency(totalRevenue), icon: DollarSign, color: 'text-emerald-400', bg: 'bg-emerald-400/10', change: '+8% vs last week' },
  ];

  const recentActivity = [
    { time: '2 min ago', event: 'New booking: Esi Ofori → Makola Market', type: 'booking' },
    { time: '15 min ago', event: 'Driver approved: Patricia Agyemang', type: 'driver' },
    { time: '28 min ago', event: 'Payment received: GHS 35.00 (Mobile Money)', type: 'payment' },
    { time: '1 hr ago', event: 'New user registered: Kwame Asante', type: 'user' },
    { time: '2 hr ago', event: 'Ride completed: Airport → Cantonments', type: 'booking' },
  ];

  const typeColors: Record<string, string> = {
    booking: 'bg-primary/10 text-primary',
    driver: 'bg-accent/10 text-accent',
    payment: 'bg-emerald-400/10 text-emerald-400',
    user: 'bg-purple-400/10 text-purple-400',
  };

  return (
    <div className="p-6 space-y-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-foreground">Admin Dashboard</h1>
          <p className="text-sm text-muted-foreground">EMAGINE DRIVIN — Platform Overview</p>
        </div>
        {pendingApprovals > 0 && (
          <div className="flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 px-3 py-2 rounded-xl text-xs font-bold">
            <AlertCircle className="w-4 h-4" />
            {pendingApprovals} pending driver approval{pendingApprovals > 1 ? 's' : ''}
          </div>
        )}
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map(k => (
          <div key={k.label} className="bg-card border border-border rounded-2xl p-4">
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl ${k.bg} flex items-center justify-center`}>
                <k.icon className={`w-5 h-5 ${k.color}`} />
              </div>
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <p className="font-black text-foreground text-2xl mb-0.5">{k.value}</p>
            <p className="text-xs text-muted-foreground font-semibold">{k.label}</p>
            <p className={`text-xs font-bold mt-1 ${k.color}`}>{k.change}</p>
          </div>
        ))}
      </div>

      {/* Driver status overview */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Approved', value: MOCK_DRIVERS.filter(d => d.status === 'approved').length, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
          { label: 'Pending', value: MOCK_DRIVERS.filter(d => d.status === 'pending').length, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
          { label: 'Suspended', value: MOCK_DRIVERS.filter(d => d.status === 'suspended').length, color: 'text-orange-400', bg: 'bg-orange-400/10' },
          { label: 'Online Now', value: onlineDrivers, color: 'text-primary', bg: 'bg-primary/10' },
        ].map(s => (
          <div key={s.label} className={`rounded-2xl p-3 border border-border ${s.bg}`}>
            <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
            <p className="text-xs text-muted-foreground font-semibold">{s.label} Drivers</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Revenue chart */}
        <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-5">
          <h3 className="font-black text-foreground text-sm mb-4">Monthly Revenue (GHS)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={MONTHLY_REVENUE} barSize={28}>
              <XAxis dataKey="month" tick={{ fill: '#8888BB', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#8888BB', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
              <Tooltip
                formatter={(v, n) => [n === 'revenue' ? `GHS ${v}` : v, n === 'revenue' ? 'Revenue' : 'Rides']}
                contentStyle={{ background: '#141428', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', color: '#F0F0FF', fontSize: '12px' }}
              />
              <Bar dataKey="revenue" fill="#FFB800" radius={[6, 6, 0, 0]} />
              <Bar dataKey="rides" fill="#4361EE" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Vehicle type pie */}
        <div className="bg-card border border-border rounded-2xl p-5">
          <h3 className="font-black text-foreground text-sm mb-4">Rides by Vehicle</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={VEHICLE_TYPE_DATA} cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={3} dataKey="value">
                {VEHICLE_TYPE_DATA.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={v => `${v}%`} contentStyle={{ background: '#141428', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', color: '#F0F0FF', fontSize: '12px' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {VEHICLE_TYPE_DATA.map(d => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                  <span className="text-muted-foreground">{d.name}</span>
                </div>
                <span className="font-bold text-foreground">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent activity */}
      <div className="bg-card border border-border rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="w-4 h-4 text-primary" />
          <h3 className="font-black text-foreground text-sm">Recent Activity</h3>
        </div>
        <div className="space-y-3">
          {recentActivity.map((a, i) => (
            <div key={i} className="flex items-center gap-3 p-3 bg-muted rounded-xl">
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${a.type === 'booking' ? 'bg-primary' : a.type === 'driver' ? 'bg-accent' : a.type === 'payment' ? 'bg-emerald-400' : 'bg-purple-400'}`} />
              <p className="text-sm text-foreground flex-1">{a.event}</p>
              <p className="text-xs text-muted-foreground flex-shrink-0">{a.time}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
