import { Link } from 'react-router';
import { Car, Shield, Star, Clock, MapPin, Smartphone, ChevronRight, CheckCircle } from 'lucide-react';
import { MockMap } from '../../components/MockMap';

const stats = [
  { value: '50,000+', label: 'Happy Riders' },
  { value: '2,800+', label: 'Verified Drivers' },
  { value: '4.9★', label: 'Average Rating' },
  { value: '15 min', label: 'Avg. Pickup Time' },
];

const vehicleTypes = [
  { type: 'Economy', icon: '🚗', price: 'From GHS 15', desc: 'Affordable everyday rides', color: 'bg-primary/10 border-primary/20' },
  { type: 'Comfort', icon: '🚙', price: 'From GHS 25', desc: 'Spacious and comfortable', color: 'bg-accent/10 border-accent/20' },
  { type: 'Premium', icon: '🏎️', price: 'From GHS 45', desc: 'Luxury vehicles, top drivers', color: 'bg-purple-500/10 border-purple-500/20' },
  { type: 'SUV', icon: '🚐', price: 'From GHS 60', desc: 'Group travel, extra space', color: 'bg-emerald-500/10 border-emerald-500/20' },
];

const features = [
  { icon: Shield, title: 'Safe & Verified', desc: 'All drivers are background-checked, licensed, and verified before joining.' },
  { icon: Clock, title: 'On-Time Pickups', desc: 'Track your driver in real-time and get accurate arrival estimates.' },
  { icon: Star, title: 'Top-Rated Service', desc: 'Our drivers maintain a 4.8+ rating through excellent service.' },
  { icon: Smartphone, title: 'Easy Booking', desc: 'Book in seconds with our simple, intuitive booking flow.' },
];

const steps = [
  { step: '01', title: 'Set Your Route', desc: 'Enter your pickup location and destination.' },
  { step: '02', title: 'Choose Vehicle', desc: 'Pick Economy, Comfort, Premium, or SUV.' },
  { step: '03', title: 'Get Matched', desc: 'We find the nearest verified driver for you.' },
  { step: '04', title: 'Ride & Pay', desc: 'Track in real-time and pay by cash, card, or Mobile Money.' },
];

const testimonials = [
  { name: 'Kwame Asante', role: 'Business Traveler', rating: 5, comment: 'EMAGINE DRIVIN has completely changed how I get around Accra. Reliable, professional, and always on time.', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop' },
  { name: 'Akosua Baah', role: 'Student, UG Legon', rating: 5, comment: 'The app is so easy to use and the drivers are always friendly. I feel safe every time I ride.', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop' },
  { name: 'Fiifi Mensah', role: 'Doctor, Korle Bu', rating: 5, comment: 'Premium service at great prices. My go-to for hospital commutes every single day.', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop' },
];

export function HomePage() {
  return (
    <div className="text-foreground" style={{ fontFamily: 'Nunito, sans-serif' }}>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-accent/10" />
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full opacity-5"
              style={{
                width: Math.random() * 300 + 50,
                height: Math.random() * 300 + 50,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                background: i % 2 === 0 ? '#FFB800' : '#4361EE',
                transform: 'translate(-50%, -50%)',
              }}
            />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-6">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-bold text-primary">Ghana's #1 Ride-Hailing Platform</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-foreground leading-tight mb-6">
              Your Ride,<br />
              <span className="text-primary">Your Way.</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-md">
              Book a trusted driver in seconds. Safe, affordable rides across Accra, Kumasi, and beyond — available 24/7.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/register" className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-bold hover:bg-primary/90 transition-all hover:scale-105">
                Book a Ride <ChevronRight className="w-4 h-4" />
              </Link>
              <Link to="/register?role=driver" className="flex items-center gap-2 border border-border text-foreground px-6 py-3 rounded-xl font-bold hover:bg-muted transition-all">
                Drive With Us
              </Link>
            </div>
            <div className="flex items-center gap-4 mt-8">
              {[1,2,3,4,5].map(i => (
                <img key={i} src={`https://images.unsplash.com/photo-${['1531746020798-e6953c6e8e04','1507003211169-0a1dd7228f2d','1494790108377-be9c29b29330','1472099645785-5658abf4ff4e','1500648767791-00dcc994a43e'][i-1]}?w=32&h=32&fit=crop`} alt="" className="w-8 h-8 rounded-full border-2 border-background object-cover -ml-2 first:ml-0" />
              ))}
              <div>
                <p className="text-sm font-bold text-foreground">50,000+ riders</p>
                <p className="text-xs text-muted-foreground">trust EMAGINE DRIVIN daily</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <MockMap className="h-96 w-full shadow-2xl" />
            <div className="absolute -top-4 -right-4 bg-card border border-border rounded-2xl p-4 shadow-xl">
              <div className="flex items-center gap-3 mb-2">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop" alt="driver" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-bold text-foreground">Emmanuel T.</p>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-primary fill-primary" />
                    <span className="text-xs text-muted-foreground">4.9 • Toyota Corolla</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Arriving in 3 min
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-card border-y border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(s => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-black text-primary mb-1">{s.value}</p>
              <p className="text-sm text-muted-foreground font-semibold">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Vehicle Types */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-foreground mb-3">Choose Your Ride</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">From budget-friendly to luxury — we have the right vehicle for every occasion.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {vehicleTypes.map(v => (
            <Link key={v.type} to="/register" className={`group border ${v.color} rounded-2xl p-6 hover:scale-105 transition-all cursor-pointer bg-card`}>
              <div className="text-4xl mb-4">{v.icon}</div>
              <h3 className="font-black text-foreground text-lg mb-1">{v.type}</h3>
              <p className="text-xs text-muted-foreground mb-3">{v.desc}</p>
              <p className="text-sm font-bold text-primary">{v.price}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-foreground mb-3">How It Works</h2>
            <p className="text-muted-foreground">Booking a ride has never been easier.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <div key={s.step} className="relative text-center">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[60%] w-full h-px border-t-2 border-dashed border-border" />
                )}
                <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-4 font-black text-primary-foreground text-xl">
                  {s.step}
                </div>
                <h3 className="font-black text-foreground text-base mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-foreground mb-3">Why EMAGINE DRIVIN?</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">We go above and beyond to ensure every ride is safe, comfortable, and memorable.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(f => (
            <div key={f.title} className="bg-card border border-border rounded-2xl p-6 hover:border-primary/30 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <f.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-black text-foreground text-base mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-foreground mb-3">What Our Riders Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(t => (
              <div key={t.name} className="bg-background border border-border rounded-2xl p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-primary fill-primary" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">"{t.comment}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.img} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-bold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <div className="bg-card border border-primary/20 rounded-3xl p-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
          <div className="relative">
            <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">Ready to Ride?</h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">Join thousands of satisfied customers across Ghana. Download the app or book online in seconds.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/register" className="bg-primary text-primary-foreground px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary/90 transition-all hover:scale-105">
                Create Free Account
              </Link>
              <Link to="/register?role=driver" className="border border-border text-foreground px-8 py-4 rounded-xl font-bold text-lg hover:bg-muted transition-all">
                Become a Driver
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
