import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { getMeApi, loginApi, logoutApi, signupApi } from '../services/api';

const AuthContext = createContext(null);

const USER_STORAGE_KEY = 'anjavash_user';
const TOKEN_STORAGE_KEY = 'anjavash_auth_token';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem(USER_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [authReady, setAuthReady] = useState(false);

  const syncUser = useCallback((nextUser) => {
    setUser(nextUser);
    try {
      if (nextUser) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(nextUser));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch {
      // Ignore storage failures
    }
  }, []);

  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (!token) {
      syncUser(null);
      return null;
    }
    try {
      const res = await getMeApi();
      if (res.user) {
        syncUser(res.user);
        return res.user;
      }
    } catch {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      syncUser(null);
    }
    return null;
  }, [syncUser]);

  useEffect(() => {
    refreshUser().finally(() => setAuthReady(true));
  }, [refreshUser]);

  const login = async ({ email, password, rememberMe }) => {
    const res = await loginApi({ email, password, rememberMe });
    if (res.token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, res.token);
    }
    syncUser(res.user || null);
    return res;
  };

  const signup = async ({ fullName, username, email, password, confirmPassword }) => {
    const res = await signupApi({ fullName, username, email, password, confirmPassword });
    if (res.token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, res.token);
    }
    syncUser(res.user || null);
    return res;
  };

  const logout = async () => {
    try {
      if (localStorage.getItem(TOKEN_STORAGE_KEY)) {
        await logoutApi();
      }
    } catch {
      // Ignore network errors on logout
    } finally {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      syncUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, authReady, login, signup, logout, refreshUser, setUser: syncUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
