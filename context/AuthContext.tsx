import { BASE_URL } from '@/constants/api';
import axios from 'axios';
import React, { createContext, ReactNode, useContext, useState } from 'react';

interface User {
  id: string;
  name: string;
  phone: string;
  city?: string;
  fitnessLevel?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (phone: string, password: string) => Promise<void>;
  register: (name: string, phone: string, password: string, city?: string, fitnessLevel?: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  const login = async (phone: string, password: string) => {
    const res = await axios.post(`${BASE_URL}/api/auth/login`, { phone, password }, { withCredentials: true });
    setUser(res.data.user);
    console.log('Login response data:', res.data);
    setToken(res.data.token ?? null);
  };

  const register = async (name: string, phone: string, password: string, city?: string, fitnessLevel?: string) => {
    const res = await axios.post(`${BASE_URL}/api/auth/register`, { name, phone, password, city, fitnessLevel }, { withCredentials: true });
    setUser(res.data.user);
    setToken(res.data.token ?? null);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
