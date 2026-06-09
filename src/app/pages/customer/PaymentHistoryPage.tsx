import { CreditCard, Smartphone, Banknote, TrendingUp, Download } from 'lucide-react';
import { MOCK_PAYMENTS, formatCurrency, formatDate } from '../../data/mockData';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { PAYMENT_METHOD_DATA } from '../../data/mockData';

const methodIcons = {
  mobile_money: <Smartphone className="w-4 h-4" />,
  card: <CreditCard className="w-4 h-4" />,
  cash: <Banknote className="w-4 h-4" />,
};

const methodColors = {
  mobile_money: 'text-primary bg-primary/10',
  card: 'text-accent bg-accent/10',
  cash: 'text-emerald-400 bg-emerald-400/10',
};

export function PaymentHistoryPage() {
  const myPayments = MOCK_PAYMENTS.slice(0, 4);
  const total = myPayments.filter(p => p.payment_status === 'paid').reduce((a, p) => a + p.amount, 0);

  return (
    <div className="p-6 space-y-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-foreground">Payment History</h1>
          <p className="text-sm text-muted-foreground">Your transaction records</p>
        </div>
        <button className="flex items-center gap-2 border border-border text-foreground text-sm font-bold px-4 py-2 rounded-xl hover:bg-muted transition-colors">
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Spent', value: formatCurrency(total), icon: TrendingUp, color: 'text-primary bg-primary/10' },
          { label: 'Transactions', value: myPayments.length, icon: CreditCard, color: 'text-accent bg-accent/10' },
          { label: 'Most Used', value: 'Mobile Money', icon: Smartphone, color: 'text-emerald-400 bg-emerald-400/10' },
        ].map(s => (
          <div key={s.label} className="bg-card border border-border rounded-2xl p-4 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center flex-shrink-0`}>
              <s.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="font-black text-foreground text-lg">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Pie chart */}
        <div className="bg-card border border-border rounded-2xl p-5">
          <h3 className="font-black text-foreground text-sm mb-4">Payment Methods</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={PAYMENT_METHOD_DATA} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                {PAYMENT_METHOD_DATA.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={(v) => `${v}%`} contentStyle={{ background: '#141428', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', color: '#F0F0FF', fontSize: '12px' }} />
              <Legend formatter={(v) => <span className="text-xs text-muted-foreground">{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Transaction list */}
        <div className="bg-card border border-border rounded-2xl p-5">
          <h3 className="font-black text-foreground text-sm mb-4">Recent Transactions</h3>
          <div className="space-y-3">
            {myPayments.map(p => (
              <div key={p.id} className="flex items-center gap-3 p-3 bg-muted rounded-xl">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${methodColors[p.payment_method]}`}>
                  {methodIcons[p.payment_method]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-foreground truncate">Ride Payment</p>
                  <p className="text-xs text-muted-foreground">{formatDate(p.created_at)}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="font-black text-foreground text-sm">{formatCurrency(p.amount)}</p>
                  <span className={`text-xs font-bold ${p.payment_status === 'paid' ? 'text-emerald-400' : 'text-yellow-400'}`}>
                    {p.payment_status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
