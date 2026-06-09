import React, { createContext, useContext, useState, useCallback } from 'react';
import { MOCK_ACCOUNTS, MOCK_USERS, MOCK_DRIVERS, type UserRole } from '../data/mockData';

interface AuthUser {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  role: UserRole;
  profile_image: string;
  driverId?: string;
}

interface AuthContextType {
  user: AuthUser | null;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
  register: (data: RegisterData) => Promise<{ ok: boolean; error?: string }>;
  updateUser: (data: Partial<AuthUser>) => void;
}

interface RegisterData {
  full_name: string;
  email: string;
  phone: string;
  password: string;
  role: UserRole;
}

const AuthContext = createContext<AuthContextType | null>(null);

const MOCK_USER_MAP: Record<string, AuthUser> = {
  'customer@emagine.com': {
    id: 'u1',
    full_name: 'Amara Diallo',
    email: 'customer@emagine.com',
    phone: '+233 24 567 8901',
    role: 'customer',
    profile_image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&fit=crop',
  },
  'driver@emagine.com': {
    id: 'du1',
    full_name: 'Emmanuel Tetteh',
    email: 'driver@emagine.com',
    phone: '+233 24 111 2222',
    role: 'driver',
    profile_image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    driverId: 'd1',
  },
  'admin@emagine.com': {
    id: 'admin1',
    full_name: 'System Administrator',
    email: 'admin@emagine.com',
    phone: '+233 30 000 0000',
    role: 'admin',
    profile_image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop',
  },
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    const stored = sessionStorage.getItem('ed_user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = useCallback(async (email: string, password: string) => {
    const account = MOCK_ACCOUNTS.find(a => a.email === email && a.password === password);
    if (!account) return { ok: false, error: 'Invalid email or password.' };
    const authUser = MOCK_USER_MAP[email];
    setUser(authUser);
    sessionStorage.setItem('ed_user', JSON.stringify(authUser));
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    sessionStorage.removeItem('ed_user');
  }, []);

  const register = useCallback(async (data: RegisterData) => {
    if (MOCK_ACCOUNTS.some(a => a.email === data.email)) {
      return { ok: false, error: 'An account with this email already exists.' };
    }
    const newUser: AuthUser = {
      id: `u_${Date.now()}`,
      full_name: data.full_name,
      email: data.email,
      phone: data.phone,
      role: data.role,
      profile_image: `https://ui-avatars.com/api/?name=${encodeURIComponent(data.full_name)}&background=FFB800&color=000`,
    };
    setUser(newUser);
    sessionStorage.setItem('ed_user', JSON.stringify(newUser));
    return { ok: true };
  }, []);

  const updateUser = useCallback((data: Partial<AuthUser>) => {
    setUser(prev => {
      if (!prev) return prev;
      const updated = { ...prev, ...data };
      sessionStorage.setItem('ed_user', JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, register, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
