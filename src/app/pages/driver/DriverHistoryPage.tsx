import { Navigation, Star } from 'lucide-react';
import { MOCK_BOOKINGS, formatCurrency, formatDate, statusColor, vehicleTypeLabel } from '../../data/mockData';

export function DriverHistoryPage() {
  const rides = MOCK_BOOKINGS.filter(b => b.driver_id === 'd1');

  return (
    <div className="p-6 space-y-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
      <div>
        <h1 className="text-2xl font-black text-foreground">Ride History</h1>
        <p className="text-sm text-muted-foreground">{rides.length} total trips</p>
      </div>

      <div className="space-y-4">
        {rides.map(b => (
          <div key={b.id} className="bg-card border border-border rounded-2xl p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-black text-foreground text-base">{b.customer_name}</p>
                <p className="text-xs text-muted-foreground">{formatDate(b.booking_date)}</p>
              </div>
              <div className="text-right">
                <p className="font-black text-foreground text-lg">{formatCurrency(b.price)}</p>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${statusColor[b.status]}`}>
                  {b.status.replace('_', ' ')}
                </span>
              </div>
            </div>
            <div className="space-y-1.5 mb-3">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                <span className="text-muted-foreground truncate">{b.pickup_location}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-destructive flex-shrink-0" />
                <span className="text-muted-foreground truncate">{b.destination}</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{b.distance_km} km • {b.duration_min} min • {vehicleTypeLabel[b.vehicle_type]}</span>
              {b.status === 'completed' && (
                <div className="flex items-center gap-1 text-primary">
                  <Star className="w-3.5 h-3.5 fill-primary" />
                  <span className="font-bold">5.0</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
