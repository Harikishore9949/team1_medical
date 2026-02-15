
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  register: (data: any, role: UserRole) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('medsync_token');
    const savedUser = localStorage.getItem('medsync_user');
    if (token && savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string, role: UserRole) => {
    setLoading(true);
    // Simulation: In a real app, use fetch('http://localhost:5000/api/login')
    await new Promise(r => setTimeout(r, 1000));
    
    const mockToken = `jwt-header.${btoa(JSON.stringify({email, role}))}.mock-signature`;
    const newUser: User = { id: 'usr_' + Math.random(), email, role, token: mockToken };
    
    localStorage.setItem('medsync_token', mockToken);
    localStorage.setItem('medsync_user', JSON.stringify(newUser));
    setUser(newUser);
    setLoading(false);
  };

  const register = async (data: any, role: UserRole) => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    
    const mockToken = `jwt-header.${btoa(JSON.stringify({email: data.email, role}))}.mock-signature`;
    const newUser: User = { id: 'usr_' + Math.random(), email: data.email, role, token: mockToken };
    
    localStorage.setItem('medsync_token', mockToken);
    localStorage.setItem('medsync_user', JSON.stringify(newUser));
    setUser(newUser);
    setLoading(false);
  };

  const logout = () => {
    localStorage.removeItem('medsync_token');
    localStorage.removeItem('medsync_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be inside AuthProvider");
  return ctx;
};
