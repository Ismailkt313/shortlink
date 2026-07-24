import React, { createContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import type { UserProfile } from '../types/user.types';
import type { LoginCredentials, RegisterCredentials } from '../types/auth.types';
import { authApi } from '../api/auth.api';
import { STORAGE_KEYS } from '../constants/app.constants';

export interface AuthContextValue {
  user: UserProfile | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (credentials: RegisterCredentials) => Promise<void>;
  logout: () => void;
  refreshProfile: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.USER_DATA);
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER_DATA);
  }, []);

  const refreshProfile = useCallback(async () => {
    try {
      const profile = await authApi.getMe();
      setUser(profile);
      localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(profile));
    } catch {
      logout();
    }
  }, [logout]);

  useEffect(() => {
    async function initAuth() {
      if (token) {
        await refreshProfile();
      }
      setIsLoading(false);
    }
    initAuth();
  }, [token, refreshProfile]);

  const login = async (credentials: LoginCredentials) => {
    const response = await authApi.login(credentials);
    setToken(response.tokens.accessToken);
    setUser(response.user);
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, response.tokens.accessToken);
    localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(response.user));
  };

  const register = async (credentials: RegisterCredentials) => {
    const response = await authApi.register(credentials);
    setToken(response.tokens.accessToken);
    setUser(response.user);
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, response.tokens.accessToken);
    localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(response.user));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user && !!token,
        isLoading,
        login,
        register,
        logout,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
