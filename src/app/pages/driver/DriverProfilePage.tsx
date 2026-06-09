import { useState } from 'react';
import { Camera, Save, Star, Navigation, CheckCircle, FileText, Car } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { MOCK_DRIVERS } from '../../data/mockData';

export function DriverProfilePage() {
  const { user } = useAuth();
  const driver = MOCK_DRIVERS.find(d => d.id === 'd1')!;
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    full_name: driver.full_name,
    phone: driver.phone,
    vehicle_plate: driver.vehicle_plate,
    vehicle_model: driver.vehicle_model,
    vehicle_color: driver.vehicle_color,
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const docs = [
    { label: 'Driving License', number: driver.license_number, status: 'verified' },
    { label: 'National ID', number: driver.national_id, status: 'verified' },
    { label: 'Vehicle Registration', number: driver.vehicle_plate, status: 'verified' },
    { label: 'Insurance Certificate', number: 'INS-2024-00123', status: 'pending' },
  ];

  return (
    <div className="p-6 space-y-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
      <div>
        <h1 className="text-2xl font-black text-foreground">Driver Profile</h1>
        <p className="text-sm text-muted-foreground">Manage your driver account</p>
      </div>

      {/* Avatar + stats */}
      <div className="bg-card border border-border rounded-2xl p-5">
        <div className="flex items-center gap-4 mb-4">
          <div className="relative">
            <img src={driver.profile_image} alt={driver.full_name} className="w-20 h-20 rounded-full object-cover border-4 border-primary/30" />
            <button className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-primary flex items-center justify-center border-2 border-background">
              <Camera className="w-4 h-4 text-primary-foreground" />
            </button>
          </div>
          <div>
            <h2 className="text-xl font-black text-foreground">{driver.full_name}</h2>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex items-center gap-1 text-primary text-sm font-bold">
                <Star className="w-3.5 h-3.5 fill-primary" />
                {driver.rating}
              </div>
              <span className="text-muted-foreground text-xs">•</span>
              <span className="text-xs text-muted-foreground">{driver.total_rides} rides</span>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full mt-1">
              <CheckCircle className="w-3 h-3" />
              {driver.status}
            </span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Total Rides', value: driver.total_rides },
            { label: 'Total Earned', value: `GHS ${(driver.total_earnings / 1000).toFixed(1)}k` },
            { label: 'Rating', value: `${driver.rating} ★` },
          ].map(s => (
            <div key={s.label} className="bg-muted rounded-xl p-3 text-center">
              <p className="font-black text-foreground text-base">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Personal info */}
      <div className="bg-card border border-border rounded-2xl p-5 space-y-4">
        <h3 className="font-black text-foreground text-sm">Personal Information</h3>
        {[
          { key: 'full_name', label: 'Full Name', type: 'text' },
          { key: 'phone', label: 'Phone Number', type: 'tel' },
        ].map(f => (
          <div key={f.key}>
            <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5">{f.label}</label>
            <input
              type={f.type}
              value={form[f.key as keyof typeof form]}
              onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
              className="w-full px-4 py-2.5 bg-input-background border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
            />
          </div>
        ))}
      </div>

      {/* Vehicle info */}
      <div className="bg-card border border-border rounded-2xl p-5 space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <Car className="w-4 h-4 text-primary" />
          <h3 className="font-black text-foreground text-sm">Vehicle Information</h3>
        </div>
        {[
          { key: 'vehicle_model', label: 'Vehicle Model', type: 'text' },
          { key: 'vehicle_plate', label: 'License Plate', type: 'text' },
          { key: 'vehicle_color', label: 'Vehicle Color', type: 'text' },
        ].map(f => (
          <div key={f.key}>
            <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5">{f.label}</label>
            <input
              type={f.type}
              value={form[f.key as keyof typeof form]}
              onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
              className="w-full px-4 py-2.5 bg-input-background border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
            />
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

      {/* Documents */}
      <div className="bg-card border border-border rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-4 h-4 text-primary" />
          <h3 className="font-black text-foreground text-sm">Documents</h3>
        </div>
        <div className="space-y-3">
          {docs.map(doc => (
            <div key={doc.label} className="flex items-center justify-between p-3 bg-muted rounded-xl">
              <div>
                <p className="text-sm font-bold text-foreground">{doc.label}</p>
                <p className="text-xs text-muted-foreground font-mono">{doc.number}</p>
              </div>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${doc.status === 'verified' ? 'text-emerald-400 bg-emerald-400/10' : 'text-yellow-400 bg-yellow-400/10'}`}>
                {doc.status}
              </span>
            </div>
          ))}
        </div>
        <button className="mt-3 w-full border border-border text-foreground py-2.5 rounded-xl font-bold text-sm hover:bg-muted transition-colors">
          Upload New Document
        </button>
      </div>
    </div>
  );
}
