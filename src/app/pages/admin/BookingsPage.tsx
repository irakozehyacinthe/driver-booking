import { useState } from 'react';
import { Search, BookOpen, Eye, X } from 'lucide-react';
import { MOCK_BOOKINGS, statusColor, vehicleTypeLabel, formatCurrency, formatDate, type BookingStatus } from '../../data/mockData';

export function BookingsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<BookingStatus | 'all'>('all');
  const [selected, setSelected] = useState<typeof MOCK_BOOKINGS[0] | null>(null);

  const filtered = MOCK_BOOKINGS.filter(b => {
    const matchSearch = b.customer_name.toLowerCase().includes(search.toLowerCase()) ||
      (b.driver_name || '').toLowerCase().includes(search.toLowerCase()) ||
      b.pickup_location.toLowerCase().includes(search.toLowerCase()) ||
      b.destination.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || b.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const filters: { label: string; value: BookingStatus | 'all' }[] = [
    { label: 'All', value: 'all' },
    { label: 'Pending', value: 'pending' },
    { label: 'Accepted', value: 'accepted' },
    { label: 'In Progress', value: 'in_progress' },
    { label: 'Completed', value: 'completed' },
    { label: 'Cancelled', value: 'cancelled' },
  ];

  return (
    <div className="p-6 space-y-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
      <div>
        <h1 className="text-2xl font-black text-foreground">Bookings</h1>
        <p className="text-sm text-muted-foreground">Monitor and manage all rides</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          { label: 'All', value: MOCK_BOOKINGS.length, color: 'text-foreground' },
          { label: 'Pending', value: MOCK_BOOKINGS.filter(b => b.status === 'pending').length, color: 'text-yellow-400' },
          { label: 'In Progress', value: MOCK_BOOKINGS.filter(b => b.status === 'in_progress').length, color: 'text-emerald-400' },
          { label: 'Completed', value: MOCK_BOOKINGS.filter(b => b.status === 'completed').length, color: 'text-primary' },
          { label: 'Cancelled', value: MOCK_BOOKINGS.filter(b => b.status === 'cancelled').length, color: 'text-destructive' },
        ].map(s => (
          <div key={s.label} className="bg-card border border-border rounded-2xl p-3 text-center">
            <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search bookings..."
            className="w-full pl-10 pr-4 py-2.5 bg-input-background border border-border rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {filters.map(f => (
            <button
              key={f.value}
              onClick={() => setStatusFilter(f.value)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${statusFilter === f.value ? 'bg-primary text-primary-foreground border-primary' : 'border-border text-muted-foreground hover:border-muted-foreground'}`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                {['Customer', 'Driver', 'Route', 'Vehicle', 'Fare', 'Status', 'Date', 'Actions'].map(h => (
                  <th key={h} className="text-left text-xs font-bold text-muted-foreground uppercase tracking-wider px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(b => (
                <tr key={b.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-bold text-foreground">{b.customer_name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{b.driver_name || '—'}</td>
                  <td className="px-4 py-3 max-w-[180px]">
                    <p className="text-xs text-foreground truncate">{b.pickup_location.split(',')[0]}</p>
                    <p className="text-xs text-muted-foreground truncate">→ {b.destination.split(',')[0]}</p>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground capitalize">{vehicleTypeLabel[b.vehicle_type]}</td>
                  <td className="px-4 py-3 font-black text-primary">{formatCurrency(b.price)}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${statusColor[b.status]}`}>
                      {b.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs">{formatDate(b.booking_date)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => setSelected(b)} className="p-1.5 rounded-lg text-accent hover:bg-accent/10 transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      {b.status === 'pending' && (
                        <button className="p-1.5 rounded-lg text-destructive hover:bg-destructive/10 transition-colors">
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <BookOpen className="w-10 h-10 mx-auto mb-2 opacity-30" />
            <p className="font-bold">No bookings found</p>
          </div>
        )}
      </div>

      {/* Detail modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <div className="bg-card border border-border rounded-2xl p-6 max-w-md w-full">
            <div className="flex items-start justify-between mb-4">
              <h3 className="font-black text-foreground text-lg">Booking #{selected.id}</h3>
              <button onClick={() => setSelected(null)} className="text-muted-foreground hover:text-foreground">✕</button>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Customer', value: selected.customer_name },
                { label: 'Driver', value: selected.driver_name || 'Not assigned' },
                { label: 'Pickup', value: selected.pickup_location },
                { label: 'Destination', value: selected.destination },
                { label: 'Vehicle', value: vehicleTypeLabel[selected.vehicle_type] },
                { label: 'Fare', value: formatCurrency(selected.price) },
                { label: 'Payment', value: selected.payment_method.replace('_', ' ') },
                { label: 'Status', value: selected.status.replace('_', ' ') },
                { label: 'Distance', value: `${selected.distance_km} km` },
                { label: 'Duration', value: `${selected.duration_min} min` },
              ].map(item => (
                <div key={item.label} className="flex items-start justify-between gap-4">
                  <span className="text-xs text-muted-foreground font-semibold flex-shrink-0">{item.label}</span>
                  <span className="text-sm font-bold text-foreground text-right capitalize">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
