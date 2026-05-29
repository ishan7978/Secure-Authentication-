import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/auth';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      loadUser(token);
    } else {
      setLoading(false);
    }
  }, []);

  const loadUser = async (token) => {
    try {
      const res = await axios.get(`${API_URL}/dashboard`, {
        headers: { 'x-auth-token': token }
      });
      setUser(res.data.user);
    } catch (err) {
      console.error(err);
      localStorage.removeItem('token');
      setUser(null);
    }
    setLoading(false);
  };

  const registerUser = async (name, email, password) => {
    try {
      const res = await axios.post(`${API_URL}/register`, { name, email, password });
      localStorage.setItem('token', res.data.token);
      await loadUser(res.data.token);
      navigate('/dashboard');
    } catch (err) {
      const errorMsg = err.response?.data?.msg || err.response?.data || err.message || 'Server Error';
      throw typeof errorMsg === 'string' ? errorMsg : 'Server Error';
    }
  };

  const loginUser = async (email, password) => {
    try {
      const res = await axios.post(`${API_URL}/login`, { email, password });
      localStorage.setItem('token', res.data.token);
      await loadUser(res.data.token);
      navigate('/dashboard');
    } catch (err) {
      const errorMsg = err.response?.data?.msg || err.response?.data || err.message || 'Server Error';
      throw typeof errorMsg === 'string' ? errorMsg : 'Server Error';
    }
  };

  const logoutUser = () => {
    localStorage.removeItem('token');
    setUser(null);
    navigate('/login');
  };

  const resetPasswordUser = async (email, newPassword) => {
    try {
      const res = await axios.post(`${API_URL}/reset-password`, { email, newPassword });
      return res.data.msg;
    } catch (err) {
      const errorMsg = err.response?.data?.msg || err.response?.data || err.message || 'Server Error';
      throw typeof errorMsg === 'string' ? errorMsg : 'Server Error';
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, registerUser, loginUser, logoutUser, resetPasswordUser }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
