import { DollarSign, TrendingUp, Navigation, Download } from 'lucide-react';
import { DRIVER_EARNINGS_WEEKLY, MONTHLY_REVENUE, formatCurrency } from '../../data/mockData';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, LineChart, Line, CartesianGrid } from 'recharts';

export function EarningsPage() {
  const weeklyTotal = DRIVER_EARNINGS_WEEKLY.reduce((a, d) => a + d.amount, 0);
  const weeklyRides = DRIVER_EARNINGS_WEEKLY.reduce((a, d) => a + d.rides, 0);
  const avgPerRide = weeklyTotal / weeklyRides;

  return (
    <div className="p-6 space-y-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-foreground">Earnings</h1>
          <p className="text-sm text-muted-foreground">Track your income and performance</p>
        </div>
        <button className="flex items-center gap-2 border border-border text-sm font-bold px-4 py-2 rounded-xl text-foreground hover:bg-muted transition-colors">
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'This Week', value: formatCurrency(weeklyTotal), icon: DollarSign, color: 'text-primary bg-primary/10' },
          { label: 'Total Rides', value: weeklyRides, icon: Navigation, color: 'text-accent bg-accent/10' },
          { label: 'Avg. Per Ride', value: formatCurrency(avgPerRide), icon: TrendingUp, color: 'text-emerald-400 bg-emerald-400/10' },
        ].map(s => (
          <div key={s.label} className="bg-card border border-border rounded-2xl p-4 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${s.color}`}>
              <s.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="font-black text-foreground text-xl">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Weekly earnings chart */}
      <div className="bg-card border border-border rounded-2xl p-5">
        <h3 className="font-black text-foreground text-sm mb-4">Daily Earnings — This Week</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={DRIVER_EARNINGS_WEEKLY} barSize={32}>
            <XAxis dataKey="date" tick={{ fill: '#8888BB', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#8888BB', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₵${v}`} />
            <Tooltip
              formatter={(v) => [`GHS ${v}`, 'Earned']}
              contentStyle={{ background: '#141428', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', color: '#F0F0FF', fontSize: '12px' }}
            />
            <Bar dataKey="amount" fill="#FFB800" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Ride breakdown */}
      <div className="bg-card border border-border rounded-2xl p-5">
        <h3 className="font-black text-foreground text-sm mb-4">Rides Per Day</h3>
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={DRIVER_EARNINGS_WEEKLY}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="date" tick={{ fill: '#8888BB', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#8888BB', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: '#141428', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', color: '#F0F0FF', fontSize: '12px' }} />
            <Line type="monotone" dataKey="rides" stroke="#4361EE" strokeWidth={2.5} dot={{ fill: '#4361EE', strokeWidth: 0, r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Daily breakdown table */}
      <div className="bg-card border border-border rounded-2xl p-5">
        <h3 className="font-black text-foreground text-sm mb-4">Daily Breakdown</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                {['Day', 'Rides', 'Earnings', 'Avg/Ride'].map(h => (
                  <th key={h} className="text-left text-xs font-bold text-muted-foreground uppercase tracking-wider pb-2 pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {DRIVER_EARNINGS_WEEKLY.map(d => (
                <tr key={d.date}>
                  <td className="py-2.5 pr-4 font-bold text-foreground">{d.date}</td>
                  <td className="py-2.5 pr-4 text-muted-foreground">{d.rides}</td>
                  <td className="py-2.5 pr-4 font-black text-primary">{formatCurrency(d.amount)}</td>
                  <td className="py-2.5 text-muted-foreground">{formatCurrency(d.amount / d.rides)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-border">
                <td className="py-2.5 pr-4 font-black text-foreground">Total</td>
                <td className="py-2.5 pr-4 font-black text-foreground">{weeklyRides}</td>
                <td className="py-2.5 pr-4 font-black text-primary">{formatCurrency(weeklyTotal)}</td>
                <td className="py-2.5 font-black text-foreground">{formatCurrency(avgPerRide)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
