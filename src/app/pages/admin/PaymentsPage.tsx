import { CreditCard, Smartphone, Banknote, TrendingUp, Download, CheckCircle, XCircle, Clock } from 'lucide-react';
import { MOCK_PAYMENTS, formatCurrency, formatDate } from '../../data/mockData';

const methodIcons = {
  mobile_money: <Smartphone className="w-3.5 h-3.5" />,
  card: <CreditCard className="w-3.5 h-3.5" />,
  cash: <Banknote className="w-3.5 h-3.5" />,
};

const statusIcons = {
  paid: <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />,
  pending: <Clock className="w-3.5 h-3.5 text-yellow-400" />,
  failed: <XCircle className="w-3.5 h-3.5 text-destructive" />,
  refunded: <XCircle className="w-3.5 h-3.5 text-muted-foreground" />,
};

export function PaymentsPage() {
  const total = MOCK_PAYMENTS.filter(p => p.payment_status === 'paid').reduce((a, p) => a + p.amount, 0);
  const pending = MOCK_PAYMENTS.filter(p => p.payment_status === 'pending').reduce((a, p) => a + p.amount, 0);

  return (
    <div className="p-6 space-y-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-foreground">Payments</h1>
          <p className="text-sm text-muted-foreground">Transaction history and revenue tracking</p>
        </div>
        <button className="flex items-center gap-2 border border-border text-sm font-bold px-4 py-2 rounded-xl text-foreground hover:bg-muted transition-colors">
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Revenue', value: formatCurrency(total), icon: TrendingUp, color: 'text-primary bg-primary/10' },
          { label: 'Pending', value: formatCurrency(pending), icon: Clock, color: 'text-yellow-400 bg-yellow-400/10' },
          { label: 'Transactions', value: MOCK_PAYMENTS.length, icon: CreditCard, color: 'text-accent bg-accent/10' },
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

      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                {['ID', 'Customer', 'Driver', 'Amount', 'Method', 'Status', 'Date'].map(h => (
                  <th key={h} className="text-left text-xs font-bold text-muted-foreground uppercase tracking-wider px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {MOCK_PAYMENTS.map(p => (
                <tr key={p.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{p.id.toUpperCase()}</td>
                  <td className="px-4 py-3 font-bold text-foreground">{p.customer_name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{p.driver_name}</td>
                  <td className="px-4 py-3 font-black text-primary">{formatCurrency(p.amount)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5 text-muted-foreground capitalize">
                      {methodIcons[p.payment_method]}
                      {p.payment_method.replace('_', ' ')}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className={`flex items-center gap-1.5 font-bold capitalize ${
                      p.payment_status === 'paid' ? 'text-emerald-400' :
                      p.payment_status === 'pending' ? 'text-yellow-400' : 'text-destructive'
                    }`}>
                      {statusIcons[p.payment_status]}
                      {p.payment_status}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{formatDate(p.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
