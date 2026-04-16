import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authAPI } from '../api/auth';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [customerDetails, setCustomerDetails] = useState(null);
  const [token, setToken] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    const savedCustomer = localStorage.getItem('customerDetails');

    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
      if (savedCustomer) {
        setCustomerDetails(JSON.parse(savedCustomer));
      }
    }
    setLoading(false);
  }, []);

  const persistAuth = (tokenVal, userData, details) => {
    localStorage.setItem('token', tokenVal);
    localStorage.setItem('user', JSON.stringify(userData));
    if (details) {
      localStorage.setItem('customerDetails', JSON.stringify(details));
    }
    setToken(tokenVal);
    setUser(userData);
    setCustomerDetails(details || null);
    setIsAuthenticated(true);
  };

  const login = useCallback(async (email, password) => {
    const res = await authAPI.login(email, password);
    const { token: jwt, data } = res;
    const userData = data?.user || {};
    const details = data?.details || null;
    persistAuth(jwt, userData, details);
    return res;
  }, []);

  const signup = useCallback(async ({ firstName, lastName, email, password }) => {
    const res = await authAPI.signup({ firstName, lastName, email, password });
    const { token: jwt, data } = res;
    const userData = data?.user || {};
    const details = data?.details || null;
    persistAuth(jwt, userData, details);
    return res;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('customerDetails');
    setToken(null);
    setUser(null);
    setCustomerDetails(null);
    setIsAuthenticated(false);
  }, []);

  const customerId = customerDetails?._id || customerDetails?.id || null;

  const value = {
    user,
    token,
    customerDetails,
    customerId,
    isAuthenticated,
    loading,
    login,
    signup,
    logout,
    setCustomerDetails,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
