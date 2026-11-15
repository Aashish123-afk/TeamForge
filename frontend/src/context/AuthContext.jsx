import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('teamforge_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() => localStorage.getItem('teamforge_token') || null);
  const [loading, setLoading] = useState(true);

  const clearAuth = useCallback(() => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('teamforge_token');
    localStorage.removeItem('teamforge_user');
  }, []);

  useEffect(() => {
    const savedToken = localStorage.getItem('teamforge_token');
    const savedUserRaw = localStorage.getItem('teamforge_user');

    if (!savedToken || !savedUserRaw) {
      setLoading(false);
      return;
    }

    let savedUser;
    try {
      savedUser = JSON.parse(savedUserRaw);
    } catch {
      clearAuth();
      setLoading(false);
      return;
    }

    if (!savedUser?.user_id) {
      clearAuth();
      setLoading(false);
      return;
    }

    api.getUser(savedUser.user_id)
      .then((freshUser) => {
        setUser(freshUser);
        setToken(savedToken);
        localStorage.setItem('teamforge_user', JSON.stringify(freshUser));
      })
      .catch((err) => {
        console.warn('Session verification failed:', err);
        if (err.status === 401) {
          clearAuth();
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (email, password) => {
    const res = await api.login(email, password);
    const authToken = res.token;
    const authUser = res.user;

    if (!authToken || !authUser) {
      throw new Error('Login response missing token or user data');
    }

    setToken(authToken);
    setUser(authUser);
    localStorage.setItem('teamforge_token', authToken);
    localStorage.setItem('teamforge_user', JSON.stringify(authUser));
    return res;
  };

  const register = async (userData) => {
    return await api.register(userData);
  };

  const logout = async () => {
    try {
      await api.logout();
    } catch (e) {
    }
    clearAuth();
  };

  const refreshUser = async () => {
    if (!user?.user_id) return null;
    const freshUser = await api.getUser(user.user_id);
    setUser(freshUser);
    localStorage.setItem('teamforge_user', JSON.stringify(freshUser));
    return freshUser;
  };

  return (
    <AuthContext.Provider value={{
      user,
      token,
      isAuthenticated: !!token && !!user,
      loading,
      login,
      register,
      logout,
      refreshUser
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
