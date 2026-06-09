import { useState } from 'react';
import { Star, MapPin, Clock, Filter } from 'lucide-react';
import { MOCK_BOOKINGS, formatCurrency, formatDate, formatTime, statusColor, vehicleTypeIcon, vehicleTypeLabel, type BookingStatus } from '../../data/mockData';

export function RideHistoryPage() {
  const [filter, setFilter] = useState<BookingStatus | 'all'>('all');
  const [rating, setRating] = useState<Record<string, number>>({});
  const [hoverRating, setHoverRating] = useState<Record<string, number>>({});

  const bookings = MOCK_BOOKINGS.filter(b => b.customer_id === 'u1' && (filter === 'all' || b.status === filter));

  const filters: { label: string; value: BookingStatus | 'all' }[] = [
    { label: 'All', value: 'all' },
    { label: 'Completed', value: 'completed' },
    { label: 'In Progress', value: 'in_progress' },
    { label: 'Pending', value: 'pending' },
    { label: 'Cancelled', value: 'cancelled' },
  ];

  return (
    <div className="p-6 space-y-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
      <div>
        <h1 className="text-2xl font-black text-foreground">Ride History</h1>
        <p className="text-sm text-muted-foreground">All your past and upcoming rides</p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {filters.map(f => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-all ${
              filter === f.value ? 'bg-primary text-primary-foreground border-primary' : 'border-border text-muted-foreground hover:border-muted-foreground'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {bookings.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <Clock className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="font-bold">No rides found</p>
          </div>
        ) : (
          bookings.map(b => (
            <div key={b.id} className="bg-card border border-border rounded-2xl p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{vehicleTypeIcon[b.vehicle_type]}</div>
                  <div>
                    <p className="font-black text-foreground text-base">{vehicleTypeLabel[b.vehicle_type]} Ride</p>
                    <p className="text-xs text-muted-foreground">{formatDate(b.booking_date)} • {b.booking_date && formatTime(b.created_at)}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-black text-foreground text-lg">{formatCurrency(b.price)}</p>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${statusColor[b.status]}`}>
                    {b.status.replace('_', ' ')}
                  </span>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">From</p>
                    <p className="text-sm text-foreground font-semibold">{b.pickup_location}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-destructive mt-1.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">To</p>
                    <p className="text-sm text-foreground font-semibold">{b.destination}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="bg-muted rounded-xl p-2.5 text-center">
                  <p className="text-xs font-black text-foreground">{b.distance_km} km</p>
                  <p className="text-xs text-muted-foreground">Distance</p>
                </div>
                <div className="bg-muted rounded-xl p-2.5 text-center">
                  <p className="text-xs font-black text-foreground">{b.duration_min} min</p>
                  <p className="text-xs text-muted-foreground">Duration</p>
                </div>
                <div className="bg-muted rounded-xl p-2.5 text-center">
                  <p className="text-xs font-black text-foreground capitalize">{b.payment_method.replace('_', ' ')}</p>
                  <p className="text-xs text-muted-foreground">Payment</p>
                </div>
              </div>

              {b.driver_name && (
                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <p className="text-sm text-muted-foreground">Driver: <span className="font-bold text-foreground">{b.driver_name}</span></p>
                  {b.status === 'completed' && (
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button
                          key={star}
                          onMouseEnter={() => setHoverRating(p => ({ ...p, [b.id]: star }))}
                          onMouseLeave={() => setHoverRating(p => ({ ...p, [b.id]: 0 }))}
                          onClick={() => setRating(p => ({ ...p, [b.id]: star }))}
                          className="transition-transform hover:scale-110"
                        >
                          <Star
                            className={`w-4 h-4 ${(hoverRating[b.id] || rating[b.id] || 0) >= star ? 'text-primary fill-primary' : 'text-muted-foreground'}`}
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
