import { useState } from 'react';
import { Search, CheckCircle, XCircle, AlertTriangle, Eye, Plus, Truck } from 'lucide-react';
import { MOCK_DRIVERS, driverStatusColor, type Driver, type DriverStatus } from '../../data/mockData';

export function DriversPage() {
  const [drivers, setDrivers] = useState<Driver[]>(MOCK_DRIVERS);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<DriverStatus | 'all'>('all');
  const [selected, setSelected] = useState<Driver | null>(null);

  const filtered = drivers.filter(d => {
    const matchSearch = d.full_name.toLowerCase().includes(search.toLowerCase()) ||
      d.vehicle_plate.toLowerCase().includes(search.toLowerCase()) ||
      d.email.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || d.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const updateStatus = (id: string, status: DriverStatus) => {
    setDrivers(prev => prev.map(d => d.id === id ? { ...d, status } : d));
    if (selected?.id === id) setSelected(prev => prev ? { ...prev, status } : null);
  };

  const filters: { label: string; value: DriverStatus | 'all'; color: string }[] = [
    { label: 'All', value: 'all', color: '' },
    { label: 'Pending', value: 'pending', color: 'text-yellow-400' },
    { label: 'Approved', value: 'approved', color: 'text-emerald-400' },
    { label: 'Rejected', value: 'rejected', color: 'text-destructive' },
    { label: 'Suspended', value: 'suspended', color: 'text-orange-400' },
  ];

  return (
    <div className="p-6 space-y-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-foreground">Drivers</h1>
          <p className="text-sm text-muted-foreground">{drivers.length} registered drivers</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-xl font-bold text-sm hover:bg-primary/90 transition-colors">
          <Plus className="w-4 h-4" />
          Add Driver
        </button>
      </div>

      {/* Status summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Pending', value: drivers.filter(d => d.status === 'pending').length, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
          { label: 'Approved', value: drivers.filter(d => d.status === 'approved').length, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
          { label: 'Suspended', value: drivers.filter(d => d.status === 'suspended').length, color: 'text-orange-400', bg: 'bg-orange-400/10' },
          { label: 'Online Now', value: drivers.filter(d => d.is_online).length, color: 'text-primary', bg: 'bg-primary/10' },
        ].map(s => (
          <div key={s.label} className={`rounded-2xl p-3 border border-border ${s.bg}`}>
            <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters + search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search drivers..."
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
                {['Driver', 'Vehicle', 'Plate', 'Status', 'Rating', 'Rides', 'Actions'].map(h => (
                  <th key={h} className="text-left text-xs font-bold text-muted-foreground uppercase tracking-wider px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(d => (
                <tr key={d.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="relative flex-shrink-0">
                        <img src={d.profile_image} alt={d.full_name} className="w-8 h-8 rounded-full object-cover" />
                        {d.is_online && <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-card" />}
                      </div>
                      <span className="font-bold text-foreground truncate max-w-[110px]">{d.full_name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground capitalize">{d.vehicle_type} — {d.vehicle_model.split(' ').slice(0,2).join(' ')}</td>
                  <td className="px-4 py-3 font-mono text-xs text-foreground font-bold">{d.vehicle_plate}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${driverStatusColor[d.status]}`}>{d.status}</span>
                  </td>
                  <td className="px-4 py-3 text-primary font-bold">{d.rating > 0 ? `${d.rating} ★` : '—'}</td>
                  <td className="px-4 py-3 text-muted-foreground">{d.total_rides}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      {d.status === 'pending' && (
                        <>
                          <button onClick={() => updateStatus(d.id, 'approved')} className="p-1.5 rounded-lg text-emerald-400 hover:bg-emerald-400/10 transition-colors" title="Approve">
                            <CheckCircle className="w-4 h-4" />
                          </button>
                          <button onClick={() => updateStatus(d.id, 'rejected')} className="p-1.5 rounded-lg text-destructive hover:bg-destructive/10 transition-colors" title="Reject">
                            <XCircle className="w-4 h-4" />
                          </button>
                        </>
                      )}
                      {d.status === 'approved' && (
                        <button onClick={() => updateStatus(d.id, 'suspended')} className="p-1.5 rounded-lg text-orange-400 hover:bg-orange-400/10 transition-colors" title="Suspend">
                          <AlertTriangle className="w-4 h-4" />
                        </button>
                      )}
                      {d.status === 'suspended' && (
                        <button onClick={() => updateStatus(d.id, 'approved')} className="p-1.5 rounded-lg text-emerald-400 hover:bg-emerald-400/10 transition-colors" title="Reactivate">
                          <CheckCircle className="w-4 h-4" />
                        </button>
                      )}
                      <button onClick={() => setSelected(d)} className="p-1.5 rounded-lg text-accent hover:bg-accent/10 transition-colors" title="View Details">
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <Truck className="w-10 h-10 mx-auto mb-2 opacity-30" />
            <p className="font-bold">No drivers found</p>
          </div>
        )}
      </div>

      {/* Driver detail modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <div className="bg-card border border-border rounded-2xl p-6 max-w-lg w-full max-h-[80vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-4">
              <h3 className="font-black text-foreground text-lg">Driver Details</h3>
              <button onClick={() => setSelected(null)} className="text-muted-foreground hover:text-foreground">✕</button>
            </div>

            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-border">
              <img src={selected.profile_image} alt={selected.full_name} className="w-14 h-14 rounded-full object-cover" />
              <div>
                <h4 className="font-black text-foreground text-base">{selected.full_name}</h4>
                <p className="text-xs text-muted-foreground">{selected.email}</p>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${driverStatusColor[selected.status]}`}>{selected.status}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              {[
                { label: 'License', value: selected.license_number },
                { label: 'National ID', value: selected.national_id },
                { label: 'Vehicle', value: selected.vehicle_model },
                { label: 'Plate', value: selected.vehicle_plate },
                { label: 'Type', value: selected.vehicle_type },
                { label: 'Color', value: selected.vehicle_color },
                { label: 'Rating', value: `${selected.rating} ★` },
                { label: 'Total Rides', value: selected.total_rides },
              ].map(item => (
                <div key={item.label} className="bg-muted rounded-xl p-3">
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="text-sm font-bold text-foreground capitalize">{item.value}</p>
                </div>
              ))}
            </div>

            {selected.status === 'pending' && (
              <div className="flex gap-3">
                <button onClick={() => { updateStatus(selected.id, 'rejected'); setSelected(null); }} className="flex-1 border border-destructive/30 text-destructive py-2.5 rounded-xl font-bold text-sm hover:bg-destructive/10 transition-colors">
                  Reject
                </button>
                <button onClick={() => { updateStatus(selected.id, 'approved'); setSelected(null); }} className="flex-1 bg-emerald-500 text-white py-2.5 rounded-xl font-bold text-sm hover:bg-emerald-500/90 transition-colors">
                  Approve Driver
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
