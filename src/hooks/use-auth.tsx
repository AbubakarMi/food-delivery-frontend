
'use client';

import { useState, useEffect, createContext, useContext, ReactNode, useCallback } from 'react';

// Define a mock User type that matches the structure of the mockUser object.
// In a real Firebase app, this would be `import type { User } from 'firebase/auth';`
export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  role: 'customer' | 'vendor' | 'rider' | 'admin';
}

const mockUsers: Record<string, User> = {
    'customer@example.com': {
        uid: 'mock-user-customer',
        email: 'customer@example.com',
        displayName: 'Adamu Bello',
        role: 'customer',
    },
    'vendor@example.com': {
        uid: 'mock-user-vendor',
        email: 'vendor@example.com',
        displayName: 'Gidan Abinci Mai Dadi',
        role: 'vendor',
    },
    'rider@example.com': {
        uid: 'mock-user-rider',
        email: 'rider@example.com',
        displayName: 'Suleiman Abubakar',
        role: 'rider',
    },
    'admin@example.com': {
        uid: 'mock-user-admin',
        email: 'admin@example.com',
        displayName: 'Babban Admin',
        role: 'admin',
    }
}


interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, pass: string) => User | null;
  logout: () => void;
  signup: (email: string, pass: string) => void;
}

const AuthContext = createContext<AuthContextType>({ 
    user: null, 
    loading: true,
    login: () => null,
    logout: () => {},
    signup: () => {},
});

const AUTH_STORAGE_KEY = 'foodie-go-auth-user';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if a user session exists in localStorage
    try {
        const storedUser = localStorage.getItem(AUTH_STORAGE_KEY);
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    } catch (error) {
        console.error("Failed to parse user from localStorage", error);
        localStorage.removeItem(AUTH_STORAGE_KEY);
    }
    setLoading(false);
  }, []);

  const login = useCallback((email: string, pass: string): User | null => {
    setLoading(true);
    // Any password is valid for now. Role is determined by email.
    const userToLogin = mockUsers[email] || { ...mockUsers['customer@example.com'], email: email, displayName: "Sabon Aboki" };
    
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userToLogin));
    setUser(userToLogin);
    setLoading(false);
    return userToLogin;
  }, []);

  const signup = useCallback((email: string, pass: string) => {
    setLoading(true);
     // Any email/password is valid for now. New signups are always customers.
    const userToLogin: User = { uid: `mock-user-${new Date().getTime()}`, email, displayName: 'Sabon Aboki', role: 'customer' };
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userToLogin));
    setUser(userToLogin);
    setLoading(false);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, signup }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
