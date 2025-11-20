import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const storedUsers = localStorage.getItem('aether_users');
    const storedCurrentUser = localStorage.getItem('aether_current_user');
    
    if (storedUsers) {
      setUsers(JSON.parse(storedUsers));
    }
    
    if (storedCurrentUser) {
      setUser(JSON.parse(storedCurrentUser));
    }
  }, []);

  // Save users to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('aether_users', JSON.stringify(users));
  }, [users]);

  // Save current user to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('aether_current_user', JSON.stringify(user));
      // Also update the user in the users array to keep wishlist in sync
      setUsers(prev => prev.map(u => u.email === user.email ? user : u));
    } else {
      localStorage.removeItem('aether_current_user');
    }
  }, [user]);

  const login = (email: string, password: string) => {
    // Admin backdoor
    if ((email === 'admin@aether.com' || email === 'admin') && password === 'admin') {
      const adminUser: User = { name: 'Admin', email, password, wishlist: [], isAdmin: true };
      setUser(adminUser);
      return true;
    }

    const foundUser = users.find(u => u.email === email && u.password === password);
    if (foundUser) {
      setUser(foundUser);
      return true;
    }
    return false;
  };

  const register = (name: string, email: string, password: string) => {
    if (users.some(u => u.email === email)) {
      return false; // User already exists
    }
    
    const newUser: User = { name, email, password, wishlist: [] };
    setUsers([...users, newUser]);
    setUser(newUser);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const toggleWishlist = (productId: string) => {
    if (!user) return;

    const isLiked = user.wishlist?.includes(productId);
    let newWishlist;
    
    if (isLiked) {
      newWishlist = user.wishlist.filter(id => id !== productId);
    } else {
      newWishlist = [...(user.wishlist || []), productId];
    }

    setUser({ ...user, wishlist: newWishlist });
  };

  const isInWishlist = (productId: string) => {
    return user?.wishlist?.includes(productId) || false;
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, toggleWishlist, isInWishlist }}>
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
