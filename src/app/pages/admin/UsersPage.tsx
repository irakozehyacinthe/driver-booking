import { useState } from 'react';
import { Search, UserX, Edit2, Trash2, Plus, Users } from 'lucide-react';
import { MOCK_USERS, type User } from '../../data/mockData';

export function UsersPage() {
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [search, setSearch] = useState('');
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const filtered = users.filter(u =>
    u.full_name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    u.phone.includes(search)
  );

  const toggleSuspend = (id: string) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' } : u));
  };

  const deleteUser = (id: string) => {
    setUsers(prev => prev.filter(u => u.id !== id));
    setConfirmDelete(null);
  };

  return (
    <div className="p-6 space-y-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-foreground">Users</h1>
          <p className="text-sm text-muted-foreground">{users.length} registered customers</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-xl font-bold text-sm hover:bg-primary/90 transition-colors">
          <Plus className="w-4 h-4" />
          Add User
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Total', value: users.length, color: 'text-foreground' },
          { label: 'Active', value: users.filter(u => u.status === 'active').length, color: 'text-emerald-400' },
          { label: 'Suspended', value: users.filter(u => u.status === 'suspended').length, color: 'text-destructive' },
        ].map(s => (
          <div key={s.label} className="bg-card border border-border rounded-2xl p-3 text-center">
            <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by name, email, or phone..."
          className="w-full pl-10 pr-4 py-2.5 bg-input-background border border-border rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
        />
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                {['User', 'Email', 'Phone', 'Status', 'Joined', 'Actions'].map(h => (
                  <th key={h} className="text-left text-xs font-bold text-muted-foreground uppercase tracking-wider px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(u => (
                <tr key={u.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <img src={u.profile_image} alt={u.full_name} className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
                      <span className="font-bold text-foreground truncate max-w-[120px]">{u.full_name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{u.email}</td>
                  <td className="px-4 py-3 text-muted-foreground">{u.phone}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${u.status === 'active' ? 'text-emerald-400 bg-emerald-400/10' : 'text-destructive bg-destructive/10'}`}>
                      {u.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{u.created_at}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleSuspend(u.id)}
                        className={`p-1.5 rounded-lg hover:bg-muted transition-colors ${u.status === 'active' ? 'text-orange-400' : 'text-emerald-400'}`}
                        title={u.status === 'active' ? 'Suspend' : 'Activate'}
                      >
                        <UserX className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 rounded-lg text-accent hover:bg-muted transition-colors" title="Edit">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setConfirmDelete(u.id)}
                        className="p-1.5 rounded-lg text-destructive hover:bg-destructive/10 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <Users className="w-10 h-10 mx-auto mb-2 opacity-30" />
            <p className="font-bold">No users found</p>
          </div>
        )}
      </div>

      {/* Delete modal */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <div className="bg-card border border-border rounded-2xl p-6 max-w-sm w-full">
            <h3 className="font-black text-foreground text-lg mb-2">Delete User?</h3>
            <p className="text-sm text-muted-foreground mb-6">This action cannot be undone. The user will be permanently removed.</p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmDelete(null)} className="flex-1 border border-border py-2.5 rounded-xl font-bold text-sm text-foreground hover:bg-muted">Cancel</button>
              <button onClick={() => deleteUser(confirmDelete)} className="flex-1 bg-destructive text-white py-2.5 rounded-xl font-bold text-sm hover:bg-destructive/90">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
