import { useState } from 'react';
import { Phone, MessageSquare, Navigation, CheckCircle, AlertTriangle, MapPin, Clock, DollarSign } from 'lucide-react';
import { MockMap } from '../../components/MockMap';
import { MOCK_BOOKINGS, formatCurrency } from '../../data/mockData';

type RideState = 'en_route' | 'arrived' | 'in_progress' | 'completed';

const STATE_STEPS: RideState[] = ['en_route', 'arrived', 'in_progress', 'completed'];

export function ActiveRidePage() {
  const [rideState, setRideState] = useState<RideState>('en_route');
  const ride = MOCK_BOOKINGS.find(b => b.status === 'in_progress' && b.driver_id === 'd1') || MOCK_BOOKINGS[0];

  const stateConfig = {
    en_route: { label: 'En Route to Pickup', next: 'arrived', nextLabel: 'I\'ve Arrived', color: 'text-primary', bg: 'bg-primary/10' },
    arrived: { label: 'Arrived at Pickup', next: 'in_progress', nextLabel: 'Start Ride', color: 'text-accent', bg: 'bg-accent/10' },
    in_progress: { label: 'Ride in Progress', next: 'completed', nextLabel: 'Complete Ride', color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
    completed: { label: 'Ride Completed', next: null, nextLabel: null, color: 'text-muted-foreground', bg: 'bg-muted' },
  };

  const current = stateConfig[rideState];
  const advance = () => {
    const idx = STATE_STEPS.indexOf(rideState);
    if (idx < STATE_STEPS.length - 1) setRideState(STATE_STEPS[idx + 1]);
  };

  return (
    <div className="p-6 space-y-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
      <div>
        <h1 className="text-2xl font-black text-foreground">Active Ride</h1>
        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mt-1 ${current.bg} ${current.color}`}>
          <div className={`w-1.5 h-1.5 rounded-full ${rideState !== 'completed' ? 'animate-pulse' : ''} bg-current`} />
          {current.label}
        </div>
      </div>

      {rideState === 'completed' ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="w-20 h-20 rounded-full bg-emerald-500/10 flex items-center justify-center mb-4">
            <CheckCircle className="w-10 h-10 text-emerald-400" />
          </div>
          <h2 className="text-xl font-black text-foreground mb-2">Ride Completed!</h2>
          <p className="text-sm text-muted-foreground mb-4">Great job! You earned {formatCurrency(ride.price)}</p>
          <div className="bg-card border border-border rounded-2xl p-5 w-full max-w-sm">
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Fare Earned', value: formatCurrency(ride.price), color: 'text-primary' },
                { label: 'Trip Duration', value: `${ride.duration_min} min`, color: 'text-foreground' },
                { label: 'Distance', value: `${ride.distance_km} km`, color: 'text-foreground' },
                { label: 'Payment', value: ride.payment_method.replace('_', ' '), color: 'text-emerald-400' },
              ].map(s => (
                <div key={s.label} className="text-center bg-muted rounded-xl p-3">
                  <p className={`font-black text-base ${s.color} capitalize`}>{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
          <button onClick={() => setRideState('en_route')} className="mt-4 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-bold text-sm hover:bg-primary/90 transition-colors">
            Ready for Next Ride
          </button>
        </div>
      ) : (
        <>
          {/* Map */}
          <MockMap
            pickup={rideState === 'en_route' ? undefined : ride.pickup_location}
            destination={rideState === 'in_progress' ? ride.destination : undefined}
            showDriver
            animated
            className="h-56 w-full"
          />

          {/* Customer info */}
          <div className="bg-card border border-border rounded-2xl p-4">
            <div className="flex items-center gap-4 mb-4 pb-4 border-b border-border">
              <img
                src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=60&h=60&fit=crop"
                alt="Amara Diallo"
                className="w-14 h-14 rounded-full object-cover border-2 border-border"
              />
              <div className="flex-1">
                <h3 className="font-black text-foreground text-base">{ride.customer_name}</h3>
                <p className="text-sm text-muted-foreground">{ride.customer_phone}</p>
              </div>
              <div className="flex gap-2">
                <button className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Phone className="w-4 h-4 text-primary" />
                </button>
                <button className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  <MessageSquare className="w-4 h-4 text-accent" />
                </button>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">Pickup</p>
                  <p className="text-sm font-bold text-foreground">{ride.pickup_location}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 rounded-full bg-destructive mt-1.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">Destination</p>
                  <p className="text-sm font-bold text-foreground">{ride.destination}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { icon: DollarSign, label: 'Fare', value: formatCurrency(ride.price), color: 'text-primary' },
                { icon: Navigation, label: 'Distance', value: `${ride.distance_km} km`, color: 'text-accent' },
                { icon: Clock, label: 'Duration', value: `${ride.duration_min} min`, color: 'text-foreground' },
              ].map(s => (
                <div key={s.label} className="bg-muted rounded-xl p-2.5 text-center">
                  <p className={`text-sm font-black ${s.color}`}>{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 border border-destructive/30 text-destructive py-3 rounded-xl font-bold text-sm hover:bg-destructive/10 transition-colors">
              <AlertTriangle className="w-4 h-4" />
              SOS Emergency
            </button>
            {current.nextLabel && (
              <button
                onClick={advance}
                className="flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-xl font-black text-sm hover:bg-primary/90 transition-colors"
              >
                <CheckCircle className="w-4 h-4" />
                {current.nextLabel}
              </button>
            )}
          </div>

          {/* Progress steps */}
          <div className="bg-card border border-border rounded-2xl p-4">
            <div className="flex items-center justify-between">
              {STATE_STEPS.filter(s => s !== 'completed').map((s, i) => {
                const idx = STATE_STEPS.indexOf(rideState);
                const isActive = STATE_STEPS.indexOf(s) <= idx;
                return (
                  <div key={s} className="flex items-center gap-2 flex-1">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 ${isActive ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                      {i + 1}
                    </div>
                    <p className={`text-xs font-bold hidden sm:block ${isActive ? 'text-foreground' : 'text-muted-foreground'}`}>
                      {s === 'en_route' ? 'En Route' : s === 'arrived' ? 'Arrived' : 'Riding'}
                    </p>
                    {i < 2 && <div className={`flex-1 h-px mx-1 ${isActive ? 'bg-primary' : 'bg-border'}`} />}
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
