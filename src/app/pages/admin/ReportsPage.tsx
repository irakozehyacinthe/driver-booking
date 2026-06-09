import { Download, BarChart3, TrendingUp, Users, Truck } from 'lucide-react';
import { MONTHLY_REVENUE, DAILY_REVENUE, VEHICLE_TYPE_DATA, PAYMENT_METHOD_DATA, formatCurrency } from '../../data/mockData';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, PieChart, Pie, Cell, Legend, LineChart, Line, CartesianGrid, Area, AreaChart } from 'recharts';

const tooltipStyle = { background: '#141428', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', color: '#F0F0FF', fontSize: '12px' };

export function ReportsPage() {
  const totalRevenue = MONTHLY_REVENUE.reduce((a, m) => a + m.revenue, 0);
  const totalRides = MONTHLY_REVENUE.reduce((a, m) => a + m.rides, 0);
  const avgMonthly = totalRevenue / MONTHLY_REVENUE.length;

  return (
    <div className="p-6 space-y-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-foreground">Revenue Reports</h1>
          <p className="text-sm text-muted-foreground">Platform analytics and financial insights</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 border border-border text-sm font-bold px-4 py-2 rounded-xl text-foreground hover:bg-muted transition-colors">
            <Download className="w-4 h-4" />
            PDF
          </button>
          <button className="flex items-center gap-2 bg-primary text-primary-foreground text-sm font-bold px-4 py-2 rounded-xl hover:bg-primary/90 transition-colors">
            <Download className="w-4 h-4" />
            Excel
          </button>
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Revenue (6mo)', value: formatCurrency(totalRevenue), icon: TrendingUp, color: 'text-primary bg-primary/10' },
          { label: 'Total Rides (6mo)', value: totalRides, icon: BarChart3, color: 'text-accent bg-accent/10' },
          { label: 'Avg. Monthly Rev.', value: formatCurrency(avgMonthly), icon: BarChart3, color: 'text-emerald-400 bg-emerald-400/10' },
          { label: 'Best Month', value: 'May', icon: TrendingUp, color: 'text-purple-400 bg-purple-400/10' },
        ].map(s => (
          <div key={s.label} className="bg-card border border-border rounded-2xl p-4">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2 ${s.color}`}>
              <s.icon className="w-4 h-4" />
            </div>
            <p className="font-black text-foreground text-lg">{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Monthly revenue area chart */}
      <div className="bg-card border border-border rounded-2xl p-5">
        <h3 className="font-black text-foreground text-sm mb-4">Monthly Revenue Trend (Jan–Jun 2024)</h3>
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={MONTHLY_REVENUE}>
            <defs>
              <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FFB800" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#FFB800" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="month" tick={{ fill: '#8888BB', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#8888BB', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₵${(v/1000).toFixed(0)}k`} />
            <Tooltip formatter={(v, n) => [n === 'revenue' ? `GHS ${v}` : v, n === 'revenue' ? 'Revenue' : 'Rides']} contentStyle={tooltipStyle} />
            <Area type="monotone" dataKey="revenue" stroke="#FFB800" strokeWidth={2.5} fill="url(#revenueGrad)" dot={{ fill: '#FFB800', r: 4, strokeWidth: 0 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Daily revenue bar chart */}
        <div className="bg-card border border-border rounded-2xl p-5">
          <h3 className="font-black text-foreground text-sm mb-4">Daily Revenue — This Week</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={DAILY_REVENUE} barSize={28}>
              <XAxis dataKey="day" tick={{ fill: '#8888BB', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip formatter={(v, n) => [n === 'revenue' ? `GHS ${v}` : v, n === 'revenue' ? 'Revenue' : 'Rides']} contentStyle={tooltipStyle} />
              <Bar dataKey="revenue" fill="#4361EE" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Payment method distribution */}
        <div className="bg-card border border-border rounded-2xl p-5">
          <h3 className="font-black text-foreground text-sm mb-4">Payment Method Split</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={PAYMENT_METHOD_DATA} cx="50%" cy="50%" outerRadius={70} paddingAngle={3} dataKey="value">
                {PAYMENT_METHOD_DATA.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={v => `${v}%`} contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-3">
            {PAYMENT_METHOD_DATA.map(d => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-sm" style={{ background: d.color }} />
                  <span className="text-muted-foreground">{d.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden w-20">
                    <div className="h-full rounded-full" style={{ width: `${d.value}%`, background: d.color }} />
                  </div>
                  <span className="font-bold text-foreground w-8 text-right">{d.value}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Vehicle type performance */}
      <div className="bg-card border border-border rounded-2xl p-5">
        <h3 className="font-black text-foreground text-sm mb-4">Vehicle Category Performance</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { category: 'Economy', rides: 530, revenue: 11800, growth: '+8%', color: '#FFB800' },
            { category: 'Comfort', rides: 448, revenue: 18600, growth: '+15%', color: '#4361EE' },
            { category: 'Premium', rides: 308, revenue: 21600, growth: '+22%', color: '#7209B7' },
            { category: 'SUV', rides: 112, revenue: 14300, growth: '+5%', color: '#06C167' },
          ].map(v => (
            <div key={v.category} className="bg-muted rounded-2xl p-4">
              <div className="w-3 h-3 rounded-full mb-2" style={{ background: v.color }} />
              <p className="font-black text-foreground text-base">{v.category}</p>
              <p className="text-xs text-muted-foreground mb-2">{v.rides} rides</p>
              <p className="font-black text-foreground">{formatCurrency(v.revenue)}</p>
              <p className="text-xs font-bold" style={{ color: v.color }}>{v.growth} this month</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
