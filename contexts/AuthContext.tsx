import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { User } from '../types';
import { MOCK_USERS } from '../constants'; // Using mock data for simulation

interface AuthContextType {
  user: User | null;
  login: (email: string, pass: string) => Promise<User | null>;
  logout: () => void;
  register: (name: string, email: string, pass: string) => Promise<User | null>;
  updateUser: (updatedData: Partial<Pick<User, 'name'>>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('cinebook_user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('cinebook_user');
    }
    setLoading(false);
  }, []);

  const login = async (email: string, pass: string): Promise<User | null> => {
    // NOTE: In a real app, password would be hashed and checked on a server.
    // Here we just find the user by email for this simulation.
    const foundUser = MOCK_USERS.find(u => u.email === email);
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('cinebook_user', JSON.stringify(foundUser));
      return foundUser;
    }
    return null;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('cinebook_user');
  };

  const register = async (name: string, email: string, pass: string): Promise<User | null> => {
    const existingUser = MOCK_USERS.find(u => u.email === email);
    if (existingUser) {
      return null; // User already exists
    }
    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      role: 'user',
    };
    // In a real app, this would be a database operation.
    MOCK_USERS.push(newUser);
    setUser(newUser);
    localStorage.setItem('cinebook_user', JSON.stringify(newUser));
    return newUser;
  };

  const updateUser = (updatedData: Partial<Pick<User, 'name'>>) => {
    if (user) {
      const updatedUser = { ...user, ...updatedData };
      setUser(updatedUser);
      localStorage.setItem('cinebook_user', JSON.stringify(updatedUser));
      
      // Also update the mock users array for consistency across sessions (simulation only)
      const userIndex = MOCK_USERS.findIndex(u => u.id === user.id);
      if (userIndex !== -1) {
        MOCK_USERS[userIndex] = { ...MOCK_USERS[userIndex], ...updatedData };
      }
    }
  };


  if (loading) {
    return <div className="min-h-screen bg-primary flex items-center justify-center text-white">Loading Session...</div>;
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, register, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
