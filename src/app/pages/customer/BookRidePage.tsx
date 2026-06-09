import { useState } from 'react';
import { MapPin, Navigation, Clock, ChevronRight, Check, Loader2, Car, Star, Phone } from 'lucide-react';
import { MockMap } from '../../components/MockMap';
import { MOCK_DRIVERS, vehicleTypeLabel, vehicleTypePrice, vehicleTypeIcon, formatCurrency, type VehicleType } from '../../data/mockData';

type Step = 'form' | 'vehicle' | 'searching' | 'confirmed';

const ACCRA_PLACES = [
  'Kotoka International Airport',
  'Accra Mall, Spintex',
  'University of Ghana, Legon',
  'Makola Market, Accra',
  'Osu Oxford Street',
  'East Legon, Accra',
  'Cantonments, Accra',
  'Labadi Beach Hotel',
  'Tema Station',
  'Achimota Mall',
  'Madina Market',
  'Atomic Junction',
];

export function BookRidePage() {
  const [step, setStep] = useState<Step>('form');
  const [pickup, setPickup] = useState('');
  const [dest, setDest] = useState('');
  const [vehicleType, setVehicleType] = useState<VehicleType>('comfort');
  const [rideType, setRideType] = useState<'instant' | 'scheduled'>('instant');
  const [scheduleTime, setScheduleTime] = useState('');
  const [payMethod, setPayMethod] = useState<'cash' | 'mobile_money' | 'card'>('mobile_money');
  const [pickupSuggestions, setPickupSuggestions] = useState<string[]>([]);
  const [destSuggestions, setDestSuggestions] = useState<string[]>([]);
  const [assignedDriver] = useState(MOCK_DRIVERS.find(d => d.status === 'approved' && d.is_online) || MOCK_DRIVERS[0]);

  const estimatedFare = pickup && dest ? (vehicleTypePrice[vehicleType] * 8.5).toFixed(2) : null;

  const handlePickupChange = (val: string) => {
    setPickup(val);
    setPickupSuggestions(val.length > 1 ? ACCRA_PLACES.filter(p => p.toLowerCase().includes(val.toLowerCase())).slice(0, 4) : []);
  };

  const handleDestChange = (val: string) => {
    setDest(val);
    setDestSuggestions(val.length > 1 ? ACCRA_PLACES.filter(p => p.toLowerCase().includes(val.toLowerCase())).slice(0, 4) : []);
  };

  const handleBook = async () => {
    setStep('searching');
    await new Promise(r => setTimeout(r, 3000));
    setStep('confirmed');
  };

  const vehicles: VehicleType[] = ['economy', 'comfort', 'premium', 'suv'];

  return (
    <div className="p-6 space-y-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
      <div>
        <h1 className="text-2xl font-black text-foreground">Book a Ride</h1>
        <p className="text-sm text-muted-foreground">Enter your details and we'll find the best driver for you.</p>
      </div>

      {step === 'searching' && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6 animate-pulse">
            <Car className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-xl font-black text-foreground mb-2">Finding your driver...</h2>
          <p className="text-sm text-muted-foreground mb-6">Searching for the nearest available driver</p>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Loader2 className="w-4 h-4 animate-spin" />
            Please wait a moment
          </div>
        </div>
      )}

      {step === 'confirmed' && assignedDriver && (
        <div className="space-y-4">
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
              <Check className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <p className="font-black text-emerald-400">Driver Found!</p>
              <p className="text-xs text-muted-foreground">Your ride has been confirmed</p>
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-5">
            <div className="flex items-center gap-4 mb-4 pb-4 border-b border-border">
              <img src={assignedDriver.profile_image} alt={assignedDriver.full_name} className="w-16 h-16 rounded-full object-cover border-2 border-primary/30" />
              <div className="flex-1">
                <h3 className="font-black text-foreground text-lg">{assignedDriver.full_name}</h3>
                <div className="flex items-center gap-1 mb-1">
                  <Star className="w-3.5 h-3.5 text-primary fill-primary" />
                  <span className="text-sm font-bold text-foreground">{assignedDriver.rating}</span>
                  <span className="text-xs text-muted-foreground">• {assignedDriver.total_rides} rides</span>
                </div>
                <p className="text-xs text-muted-foreground">{assignedDriver.vehicle_model} • {assignedDriver.vehicle_color}</p>
              </div>
              <div className="text-right">
                <div className="bg-primary text-primary-foreground font-black text-lg px-3 py-1 rounded-lg">{assignedDriver.vehicle_plate}</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4">
              {[
                { label: 'ETA', value: '4 min' },
                { label: 'Distance', value: '8.5 km' },
                { label: 'Fare', value: estimatedFare ? `GHS ${estimatedFare}` : 'GHS 29.75' },
              ].map(s => (
                <div key={s.label} className="bg-muted rounded-xl p-3 text-center">
                  <p className="font-black text-foreground text-sm">{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="space-y-2 mb-4 text-sm">
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                <span className="text-muted-foreground"><strong className="text-foreground">Pickup:</strong> {pickup || 'East Legon, Accra'}</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 rounded-full bg-destructive mt-1.5 flex-shrink-0" />
                <span className="text-muted-foreground"><strong className="text-foreground">Drop-off:</strong> {dest || 'Achimota Mall, Accra'}</span>
              </div>
            </div>

            <MockMap pickup={pickup || 'East Legon'} destination={dest || 'Achimota Mall'} showDriver animated className="h-48 mb-4" />

            <div className="flex gap-3">
              <button className="flex-1 flex items-center justify-center gap-2 border border-border text-foreground py-3 rounded-xl font-bold text-sm hover:bg-muted transition-colors">
                <Phone className="w-4 h-4" />
                Call Driver
              </button>
              <button
                onClick={() => { setStep('form'); setPickup(''); setDest(''); }}
                className="flex-1 bg-destructive/10 text-destructive border border-destructive/20 py-3 rounded-xl font-bold text-sm hover:bg-destructive/20 transition-colors"
              >
                Cancel Ride
              </button>
            </div>
          </div>
        </div>
      )}

      {(step === 'form' || step === 'vehicle') && (
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            {/* Route */}
            <div className="bg-card border border-border rounded-2xl p-5 space-y-4">
              <h3 className="font-black text-foreground text-sm">Route Details</h3>

              {/* Pickup */}
              <div className="relative">
                <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5">Pickup Location</label>
                <div className="relative">
                  <Navigation className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
                  <input
                    value={pickup}
                    onChange={e => handlePickupChange(e.target.value)}
                    placeholder="Enter pickup location..."
                    className="w-full pl-10 pr-4 py-2.5 bg-input-background border border-border rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                  />
                </div>
                {pickupSuggestions.length > 0 && (
                  <div className="absolute z-10 top-full left-0 right-0 mt-1 bg-popover border border-border rounded-xl shadow-xl overflow-hidden">
                    {pickupSuggestions.map(s => (
                      <button key={s} onClick={() => { setPickup(s); setPickupSuggestions([]); }} className="w-full text-left px-4 py-2.5 text-sm text-foreground hover:bg-muted flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />{s}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Destination */}
              <div className="relative">
                <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5">Destination</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-destructive" />
                  <input
                    value={dest}
                    onChange={e => handleDestChange(e.target.value)}
                    placeholder="Where are you going?"
                    className="w-full pl-10 pr-4 py-2.5 bg-input-background border border-border rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                  />
                </div>
                {destSuggestions.length > 0 && (
                  <div className="absolute z-10 top-full left-0 right-0 mt-1 bg-popover border border-border rounded-xl shadow-xl overflow-hidden">
                    {destSuggestions.map(s => (
                      <button key={s} onClick={() => { setDest(s); setDestSuggestions([]); }} className="w-full text-left px-4 py-2.5 text-sm text-foreground hover:bg-muted flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />{s}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Ride type */}
              <div>
                <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5">Ride Type</label>
                <div className="grid grid-cols-2 gap-2">
                  {(['instant', 'scheduled'] as const).map(t => (
                    <button
                      key={t}
                      onClick={() => setRideType(t)}
                      className={`py-2.5 rounded-xl text-sm font-bold border-2 transition-all ${rideType === t ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground'}`}
                    >
                      {t === 'instant' ? '⚡ Instant' : '📅 Scheduled'}
                    </button>
                  ))}
                </div>
                {rideType === 'scheduled' && (
                  <input
                    type="datetime-local"
                    value={scheduleTime}
                    onChange={e => setScheduleTime(e.target.value)}
                    className="mt-2 w-full px-4 py-2.5 bg-input-background border border-border rounded-xl text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                )}
              </div>
            </div>

            {/* Vehicle */}
            <div className="bg-card border border-border rounded-2xl p-5">
              <h3 className="font-black text-foreground text-sm mb-3">Vehicle Type</h3>
              <div className="grid grid-cols-2 gap-2">
                {vehicles.map(v => (
                  <button
                    key={v}
                    onClick={() => setVehicleType(v)}
                    className={`flex items-center gap-2 p-3 rounded-xl border-2 transition-all ${vehicleType === v ? 'border-primary bg-primary/10' : 'border-border hover:border-muted-foreground'}`}
                  >
                    <span className="text-xl">{vehicleTypeIcon[v]}</span>
                    <div className="text-left">
                      <p className={`text-xs font-black ${vehicleType === v ? 'text-primary' : 'text-foreground'}`}>{vehicleTypeLabel[v]}</p>
                      <p className="text-xs text-muted-foreground">GHS {(vehicleTypePrice[v] * 8.5).toFixed(0)}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Payment */}
            <div className="bg-card border border-border rounded-2xl p-5">
              <h3 className="font-black text-foreground text-sm mb-3">Payment Method</h3>
              <div className="space-y-2">
                {[
                  { method: 'mobile_money' as const, label: 'Mobile Money', icon: '📱' },
                  { method: 'card' as const, label: 'Card', icon: '💳' },
                  { method: 'cash' as const, label: 'Cash', icon: '💵' },
                ].map(p => (
                  <button
                    key={p.method}
                    onClick={() => setPayMethod(p.method)}
                    className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl border-2 text-sm font-bold transition-all ${payMethod === p.method ? 'border-primary bg-primary/10 text-primary' : 'border-border text-foreground hover:border-muted-foreground'}`}
                  >
                    <span>{p.icon}</span>
                    {p.label}
                    {payMethod === p.method && <Check className="w-4 h-4 ml-auto" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Confirm */}
            {estimatedFare && (
              <div className="bg-card border border-primary/20 rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">Estimated Fare</p>
                  <p className="text-2xl font-black text-primary">GHS {estimatedFare}</p>
                </div>
                <button
                  onClick={handleBook}
                  disabled={!pickup || !dest}
                  className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-black text-sm hover:bg-primary/90 disabled:opacity-50 transition-all"
                >
                  Book Now <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {!estimatedFare && (
              <button
                onClick={() => { if (pickup && dest) handleBook(); }}
                disabled={!pickup || !dest}
                className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-black text-base hover:bg-primary/90 disabled:opacity-50 transition-all"
              >
                {pickup && dest ? 'Book Ride' : 'Enter route to continue'}
              </button>
            )}
          </div>

          {/* Map */}
          <div className="hidden lg:block">
            <MockMap pickup={pickup} destination={dest} showDriver={!!(pickup && dest)} animated className="h-full min-h-[500px]" />
          </div>
        </div>
      )}
    </div>
  );
}
