import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { User } from '../data/products';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string, phone: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('vm_user');
    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);

  const login = async (email: string, _password: string): Promise<boolean> => {
    const users = JSON.parse(localStorage.getItem('vm_users') || '[]');
    const found = users.find((u: any) => u.email === email);
    if (found) {
      setUser(found);
      localStorage.setItem('vm_user', JSON.stringify(found));
      return true;
    }
    // Demo: create user on first login
    const newUser: User = {
      id: Date.now().toString(),
      name: email.split('@')[0],
      email,
      phone: '',
      address: '',
      isAdmin: email === 'admin@varanasimart.com',
    };
    users.push(newUser);
    localStorage.setItem('vm_users', JSON.stringify(users));
    setUser(newUser);
    localStorage.setItem('vm_user', JSON.stringify(newUser));
    return true;
  };

  const register = async (name: string, email: string, _password: string, phone: string): Promise<boolean> => {
    const users = JSON.parse(localStorage.getItem('vm_users') || '[]');
    const exists = users.find((u: any) => u.email === email);
    if (exists) return false;
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      phone,
      address: '',
      isAdmin: email === 'admin@varanasimart.com',
    };
    users.push(newUser);
    localStorage.setItem('vm_users', JSON.stringify(users));
    setUser(newUser);
    localStorage.setItem('vm_user', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('vm_user');
  };

  const updateProfile = (data: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    setUser(updated);
    localStorage.setItem('vm_user', JSON.stringify(updated));
    const users = JSON.parse(localStorage.getItem('vm_users') || '[]');
    const idx = users.findIndex((u: any) => u.id === user.id);
    if (idx >= 0) {
      users[idx] = updated;
      localStorage.setItem('vm_users', JSON.stringify(users));
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
