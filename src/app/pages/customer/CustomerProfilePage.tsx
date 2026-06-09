import { useState } from 'react';
import { Camera, Save, User, Phone, Mail, Shield, Star, Navigation } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { MOCK_BOOKINGS } from '../../data/mockData';

export function CustomerProfilePage() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    full_name: user?.full_name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });
  const [saved, setSaved] = useState(false);

  const myBookings = MOCK_BOOKINGS.filter(b => b.customer_id === 'u1');
  const completed = myBookings.filter(b => b.status === 'completed').length;

  const handleSave = () => {
    updateUser(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-6 space-y-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
      <div>
        <h1 className="text-2xl font-black text-foreground">My Profile</h1>
        <p className="text-sm text-muted-foreground">Manage your account information</p>
      </div>

      {/* Avatar */}
      <div className="flex items-center gap-5 bg-card border border-border rounded-2xl p-5">
        <div className="relative">
          <img src={user?.profile_image} alt={user?.full_name} className="w-20 h-20 rounded-full object-cover border-4 border-primary/30" />
          <button className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-primary flex items-center justify-center border-2 border-background">
            <Camera className="w-4 h-4 text-primary-foreground" />
          </button>
        </div>
        <div>
          <h2 className="text-xl font-black text-foreground">{user?.full_name}</h2>
          <p className="text-sm text-muted-foreground capitalize">{user?.role} Account</p>
          <div className="flex items-center gap-3 mt-2">
            <span className="flex items-center gap-1 text-xs text-primary font-bold">
              <Star className="w-3 h-3 fill-primary" />
              5.0 rating
            </span>
            <span className="flex items-center gap-1 text-xs text-muted-foreground font-semibold">
              <Navigation className="w-3 h-3" />
              {completed} rides
            </span>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="bg-card border border-border rounded-2xl p-5 space-y-4">
        <h3 className="font-black text-foreground text-sm">Personal Information</h3>
        {[
          { key: 'full_name', label: 'Full Name', icon: User, type: 'text' },
          { key: 'email', label: 'Email Address', icon: Mail, type: 'email' },
          { key: 'phone', label: 'Phone Number', icon: Phone, type: 'tel' },
        ].map(f => (
          <div key={f.key}>
            <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5">{f.label}</label>
            <div className="relative">
              <f.icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type={f.type}
                value={form[f.key as keyof typeof form]}
                onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                className="w-full pl-10 pr-4 py-2.5 bg-input-background border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
              />
            </div>
          </div>
        ))}
        <button
          onClick={handleSave}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${saved ? 'bg-emerald-500 text-white' : 'bg-primary text-primary-foreground hover:bg-primary/90'}`}
        >
          <Save className="w-4 h-4" />
          {saved ? 'Saved!' : 'Save Changes'}
        </button>
      </div>

      {/* Security */}
      <div className="bg-card border border-border rounded-2xl p-5">
        <h3 className="font-black text-foreground text-sm mb-4">Security</h3>
        <div className="space-y-3">
          {[
            { label: 'Change Password', desc: 'Update your account password' },
            { label: 'Two-Factor Authentication', desc: 'Add an extra layer of security' },
            { label: 'Login History', desc: 'View recent sign-in activity' },
          ].map(item => (
            <div key={item.label} className="flex items-center justify-between p-3 bg-muted rounded-xl">
              <div className="flex items-center gap-3">
                <Shield className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-bold text-foreground">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
              </div>
              <button className="text-xs text-primary font-bold hover:underline">Manage</button>
            </div>
          ))}
        </div>
      </div>

      {/* Danger zone */}
      <div className="bg-card border border-destructive/20 rounded-2xl p-5">
        <h3 className="font-black text-destructive text-sm mb-3">Danger Zone</h3>
        <button className="text-sm font-bold text-destructive border border-destructive/20 px-4 py-2 rounded-xl hover:bg-destructive/10 transition-colors">
          Delete Account
        </button>
      </div>
    </div>
  );
}
