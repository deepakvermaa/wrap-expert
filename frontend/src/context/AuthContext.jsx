import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('wrap_expert_token') || null);
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('wrap_expert_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      api.get('/auth/me')
        .then((res) => {
          setUser((prev) => ({
            username: res.data.username,
            role: res.data.role || prev?.role || 'ROLE_ADMIN',
          }));
        })
        .catch(() => {
          logout();
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [token]);

  const login = async (username, password) => {
    const res = await api.post('/auth/login', { username, password });
    const { token: jwtToken, username: uname, role } = res.data;
    localStorage.setItem('wrap_expert_token', jwtToken);
    const userData = { username: uname, role };
    localStorage.setItem('wrap_expert_user', JSON.stringify(userData));
    setToken(jwtToken);
    setUser(userData);
    return res.data;
  };

  const refreshSession = (authData) => {
    if (!authData) return;
    if (authData.token) {
      localStorage.setItem('wrap_expert_token', authData.token);
      setToken(authData.token);
    }
    const userData = {
      username: authData.username,
      email: authData.email,
      role: authData.role || user?.role || 'ROLE_ADMIN',
    };
    localStorage.setItem('wrap_expert_user', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('wrap_expert_token');
    localStorage.removeItem('wrap_expert_user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, isAuthenticated: !!token, loading, login, refreshSession, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
