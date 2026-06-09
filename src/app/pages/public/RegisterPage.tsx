import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { Car, Eye, EyeOff, AlertCircle, Loader2, User, Truck, CheckCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import type { UserRole } from '../../data/mockData';

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const defaultRole = (searchParams.get('role') as UserRole) || 'customer';

  const [role, setRole] = useState<UserRole>(defaultRole);
  const [form, setForm] = useState({ full_name: '', email: '', phone: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirm) { setError('Passwords do not match.'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    const result = await register({ ...form, role });
    setLoading(false);
    if (!result.ok) { setError(result.error || 'Registration failed'); return; }
    navigate(role === 'driver' ? '/driver' : '/customer');
  };

  const driverBenefits = ['Flexible working hours', 'Competitive earnings', 'Weekly payouts', 'Driver support team'];

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-12" style={{ fontFamily: 'Nunito, sans-serif' }}>
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Car className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="font-black text-foreground text-xl">EMAGINE <span className="text-primary">DRIVIN</span></span>
          </Link>
          <h1 className="text-3xl font-black text-foreground mb-2">Create an Account</h1>
          <p className="text-muted-foreground text-sm">Join thousands of riders and drivers across Ghana</p>
        </div>

        {/* Role Selector */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {(['customer', 'driver'] as UserRole[]).map(r => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 font-bold text-sm transition-all ${
                role === r
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border text-muted-foreground hover:border-muted-foreground'
              }`}
            >
              {r === 'customer' ? <User className="w-5 h-5" /> : <Truck className="w-5 h-5" />}
              {r === 'customer' ? 'Rider' : 'Driver'}
            </button>
          ))}
        </div>

        {role === 'driver' && (
          <div className="bg-card border border-accent/20 rounded-2xl p-4 mb-6">
            <p className="text-xs font-bold text-accent uppercase tracking-wider mb-2">Driver Benefits</p>
            <ul className="space-y-1.5">
              {driverBenefits.map(b => (
                <li key={b} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="bg-card border border-border rounded-2xl p-6 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="flex items-center gap-2 bg-destructive/10 border border-destructive/20 rounded-lg px-4 py-3 text-sm text-destructive">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {error}
              </div>
            )}

            {[
              { key: 'full_name', label: 'Full Name', type: 'text', placeholder: 'Kwame Asante' },
              { key: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com' },
              { key: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+233 24 000 0000' },
            ].map(f => (
              <div key={f.key}>
                <label className="block text-sm font-bold text-foreground mb-1.5">{f.label}</label>
                <input
                  type={f.type}
                  value={form[f.key as keyof typeof form]}
                  onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                  placeholder={f.placeholder}
                  required
                  className="w-full px-4 py-2.5 bg-input-background border border-border rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                />
              </div>
            ))}

            <div>
              <label className="block text-sm font-bold text-foreground mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                  placeholder="Min. 6 characters"
                  required
                  className="w-full px-4 py-2.5 bg-input-background border border-border rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm pr-10"
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-foreground mb-1.5">Confirm Password</label>
              <input
                type="password"
                value={form.confirm}
                onChange={e => setForm(p => ({ ...p, confirm: e.target.value }))}
                placeholder="Repeat your password"
                required
                className="w-full px-4 py-2.5 bg-input-background border border-border rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
              />
            </div>

            {role === 'driver' && (
              <div className="bg-muted rounded-xl p-3 text-xs text-muted-foreground">
                <strong className="text-foreground">Note:</strong> As a driver, you'll need to submit your driving license, national ID, and vehicle documents. Your account will be reviewed within 24 hours.
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-xl font-bold text-sm hover:bg-primary/90 disabled:opacity-60 transition-all"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {loading ? 'Creating Account...' : `Create ${role === 'driver' ? 'Driver' : 'Rider'} Account`}
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-4">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-bold hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
