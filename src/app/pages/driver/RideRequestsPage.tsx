import { useState } from 'react';
import { MapPin, Phone, User, Navigation, Clock, X, Check, ChevronRight } from 'lucide-react';
import { MOCK_BOOKINGS, formatCurrency, vehicleTypeLabel } from '../../data/mockData';

export function RideRequestsPage() {
  const [dismissed, setDismissed] = useState<string[]>([]);
  const [accepted, setAccepted] = useState<string[]>([]);

  const pendingRides = MOCK_BOOKINGS.filter(b => b.status === 'pending' && !dismissed.includes(b.id));

  const mockRequests = [
    {
      id: 'req1',
      customer_name: 'Kofi Mensah',
      customer_phone: '+233 20 123 4567',
      customer_img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop',
      pickup: 'Accra Mall, Spintex Road',
      destination: 'Kotoka Airport, Accra',
      distance_km: 9.4,
      duration_min: 28,
      fare: 42.50,
      vehicle_type: 'comfort',
      eta_to_pickup: 5,
    },
    {
      id: 'req2',
      customer_name: 'Esi Ofori',
      customer_phone: '+233 55 987 6543',
      customer_img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop',
      pickup: 'East Legon, Accra',
      destination: 'Osu Oxford Street, Accra',
      distance_km: 6.2,
      duration_min: 20,
      fare: 28.00,
      vehicle_type: 'economy',
      eta_to_pickup: 3,
    },
  ];

  const activeRequests = mockRequests.filter(r => !dismissed.includes(r.id) && !accepted.includes(r.id));

  return (
    <div className="p-6 space-y-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
      <div>
        <h1 className="text-2xl font-black text-foreground">Ride Requests</h1>
        <p className="text-sm text-muted-foreground">{activeRequests.length} incoming request{activeRequests.length !== 1 ? 's' : ''}</p>
      </div>

      {activeRequests.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <Navigation className="w-8 h-8 text-muted-foreground opacity-50" />
          </div>
          <p className="font-black text-foreground mb-1">No Ride Requests</p>
          <p className="text-sm text-muted-foreground">Stay online to receive ride requests from nearby customers.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {activeRequests.map(req => (
            <div key={req.id} className="bg-card border border-border rounded-2xl overflow-hidden">
              {/* Header */}
              <div className="bg-primary/10 border-b border-border px-5 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-sm font-black text-primary">New Ride Request</span>
                </div>
                <span className="text-xs text-muted-foreground font-bold">Expires in 30s</span>
              </div>

              <div className="p-5 space-y-4">
                {/* Customer */}
                <div className="flex items-center gap-3">
                  <img src={req.customer_img} alt={req.customer_name} className="w-12 h-12 rounded-full object-cover border-2 border-border" />
                  <div className="flex-1">
                    <p className="font-black text-foreground text-base">{req.customer_name}</p>
                    <p className="text-xs text-muted-foreground">{req.customer_phone}</p>
                  </div>
                  <button className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Phone className="w-4 h-4 text-accent" />
                  </button>
                </div>

                {/* Route */}
                <div className="bg-muted rounded-xl p-4 space-y-3">
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">Pickup</p>
                      <p className="text-sm font-bold text-foreground">{req.pickup}</p>
                    </div>
                  </div>
                  <div className="ml-1 h-4 border-l-2 border-dashed border-muted-foreground/30" />
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-destructive mt-1.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">Drop-off</p>
                      <p className="text-sm font-bold text-foreground">{req.destination}</p>
                    </div>
                  </div>
                </div>

                {/* Trip details */}
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { label: 'Fare', value: formatCurrency(req.fare), highlight: true },
                    { label: 'Distance', value: `${req.distance_km} km` },
                    { label: 'Duration', value: `${req.duration_min} min` },
                    { label: 'ETA', value: `${req.eta_to_pickup} min`, note: 'to pickup' },
                  ].map(d => (
                    <div key={d.label} className={`rounded-xl p-2.5 text-center ${d.highlight ? 'bg-primary/10 border border-primary/20' : 'bg-muted'}`}>
                      <p className={`text-xs font-black ${d.highlight ? 'text-primary' : 'text-foreground'}`}>{d.value}</p>
                      <p className="text-xs text-muted-foreground">{d.label}</p>
                    </div>
                  ))}
                </div>

                {/* Vehicle type */}
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">Vehicle:</span>
                  <span className="text-xs font-bold text-foreground capitalize">{vehicleTypeLabel[req.vehicle_type as keyof typeof vehicleTypeLabel]}</span>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setDismissed(p => [...p, req.id])}
                    className="flex items-center justify-center gap-2 border border-destructive/30 text-destructive py-3 rounded-xl font-black text-sm hover:bg-destructive/10 transition-colors"
                  >
                    <X className="w-4 h-4" />
                    Decline
                  </button>
                  <button
                    onClick={() => setAccepted(p => [...p, req.id])}
                    className="flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-xl font-black text-sm hover:bg-primary/90 transition-colors"
                  >
                    <Check className="w-4 h-4" />
                    Accept Ride
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {accepted.length > 0 && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4">
          <p className="font-black text-emerald-400 text-sm mb-1">Ride Accepted!</p>
          <p className="text-xs text-muted-foreground mb-3">Head to the pickup location. The customer has been notified.</p>
          <button className="flex items-center gap-2 text-sm font-bold text-emerald-400 hover:underline">
            View Active Ride <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
