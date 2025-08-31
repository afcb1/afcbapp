import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: Omit<User, 'id' | 'createdAt'>) => Promise<boolean>;
  logout: () => void;
  resetPassword: (email: string) => Promise<boolean>;
  sessionTimeLeft: number;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [sessionTimeLeft, setSessionTimeLeft] = useState(26 * 60); // 26 minutes in seconds

  // Initialize default admin user
  useEffect(() => {
    const users = localStorage.getItem('afc_users');
    if (!users) {
      const defaultAdmin: User = {
        id: 'AFC-ADMIN-001',
        name: 'Er. Aman A Bekinal',
        email: 'afcbijapur@gmail.com',
        password: 'Bekinal@1425@',
        role: 'admin',
        mobile: '+91 72-0404-2626',
        address: 'J M Road, Near K H B Colony, Bijapur, Vijayapura – 586104',
        createdAt: new Date().toISOString()
      };
      localStorage.setItem('afc_users', JSON.stringify([defaultAdmin]));
    }

    // Check for existing session
    const savedUser = localStorage.getItem('afc_current_user');
    const sessionStart = localStorage.getItem('afc_session_start');
    
    if (savedUser && sessionStart) {
      const elapsed = (Date.now() - parseInt(sessionStart)) / 1000;
      if (elapsed < 26 * 60) {
        setUser(JSON.parse(savedUser));
        setSessionTimeLeft(26 * 60 - elapsed);
      } else {
        logout();
      }
    }
  }, []);

  // Session timer for users (not admin)
  useEffect(() => {
    if (user && user.role === 'user' && sessionTimeLeft > 0) {
      const timer = setInterval(() => {
        setSessionTimeLeft(prev => {
          if (prev <= 1) {
            logout();
            alert('Session expired. Please login again.');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [user, sessionTimeLeft]);

  const login = async (email: string, password: string): Promise<boolean> => {
    const users = JSON.parse(localStorage.getItem('afc_users') || '[]');
    const foundUser = users.find((u: User) => u.email === email && u.password === password);
    
    if (foundUser) {
      setUser(foundUser);
      setSessionTimeLeft(26 * 60);
      localStorage.setItem('afc_current_user', JSON.stringify(foundUser));
      localStorage.setItem('afc_session_start', Date.now().toString());
      return true;
    }
    return false;
  };

  const register = async (userData: Omit<User, 'id' | 'createdAt'>): Promise<boolean> => {
    const users = JSON.parse(localStorage.getItem('afc_users') || '[]');
    
    // Check if email already exists
    if (users.find((u: User) => u.email === userData.email)) {
      return false;
    }

    // Generate unique AFC user ID
    const userCount = users.filter((u: User) => u.role === 'user').length;
    const afcUserId = `AFC-USER-${String(userCount + 1).padStart(3, '0')}`;

    const newUser: User = {
      ...userData,
      id: afcUserId,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('afc_users', JSON.stringify(users));
    return true;
  };

  const resetPassword = async (email: string): Promise<boolean> => {
    const users = JSON.parse(localStorage.getItem('afc_users') || '[]');
    const userIndex = users.findIndex((u: User) => u.email === email);
    
    if (userIndex !== -1) {
      const newPassword = 'temp' + Math.random().toString(36).substr(2, 6);
      users[userIndex].password = newPassword;
      localStorage.setItem('afc_users', JSON.stringify(users));
      alert(`Your new temporary password is: ${newPassword}`);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setSessionTimeLeft(26 * 60);
    localStorage.removeItem('afc_current_user');
    localStorage.removeItem('afc_session_start');
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      register,
      logout,
      resetPassword,
      sessionTimeLeft
    }}>
      {children}
    </AuthContext.Provider>
  );
};