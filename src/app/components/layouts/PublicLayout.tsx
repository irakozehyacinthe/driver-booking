import { Link, useLocation, Outlet } from 'react-router';
import { Car, Menu, X } from 'lucide-react';
import { useState } from 'react';

export function PublicLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/services', label: 'Services' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: 'Nunito, sans-serif' }}>
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Car className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-black text-foreground text-lg tracking-tight">
              EMAGINE <span className="text-primary">DRIVIN</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map(l => (
              <Link
                key={l.to}
                to={l.to}
                className={`text-sm font-semibold transition-colors ${
                  location.pathname === l.to ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link to="/login" className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors px-4 py-2">
              Sign In
            </Link>
            <Link to="/register" className="text-sm font-bold bg-primary text-primary-foreground px-5 py-2 rounded-lg hover:bg-primary/90 transition-colors">
              Get Started
            </Link>
          </div>

          <button className="md:hidden p-2 text-muted-foreground" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-card border-t border-border px-4 py-4 flex flex-col gap-3">
            {navLinks.map(l => (
              <Link key={l.to} to={l.to} className="text-sm font-semibold text-muted-foreground" onClick={() => setMenuOpen(false)}>{l.label}</Link>
            ))}
            <div className="flex flex-col gap-2 pt-2 border-t border-border">
              <Link to="/login" className="text-sm font-semibold text-center py-2 border border-border rounded-lg text-foreground" onClick={() => setMenuOpen(false)}>Sign In</Link>
              <Link to="/register" className="text-sm font-bold text-center bg-primary text-primary-foreground py-2 rounded-lg" onClick={() => setMenuOpen(false)}>Get Started</Link>
            </div>
          </div>
        )}
      </nav>

      <div className="pt-16">
        <Outlet />
      </div>

      <footer className="bg-card border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
                <Car className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-black text-foreground">EMAGINE <span className="text-primary">DRIVIN</span></span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">Your premium ride-hailing platform across Ghana. Safe, fast, and reliable.</p>
          </div>
          {[
            { title: 'Company', links: ['About', 'Careers', 'Press', 'Blog'] },
            { title: 'Services', links: ['Economy', 'Comfort', 'Premium', 'SUV'] },
            { title: 'Support', links: ['Help Center', 'Safety', 'Terms', 'Privacy'] },
          ].map(col => (
            <div key={col.title}>
              <h4 className="text-xs font-bold text-foreground uppercase tracking-wider mb-3">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map(link => (
                  <li key={link}>
                    <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 mt-8 border-t border-border flex items-center justify-between">
          <p className="text-xs text-muted-foreground">© 2024 EMAGINE DRIVIN. All rights reserved.</p>
          <p className="text-xs text-muted-foreground">Accra, Ghana 🇬🇭</p>
        </div>
      </footer>
    </div>
  );
}
