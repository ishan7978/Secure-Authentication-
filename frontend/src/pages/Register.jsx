import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, Navigate } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState(null);
  const { registerUser, user } = useContext(AuthContext);

  const { name, email, password } = formData;

  if (user) {
    return <Navigate to="/dashboard" />;
  }

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser(name, email, password);
    } catch (err) {
      setError(err);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create Account</h2>
        <p className="auth-subtitle">Join our secure platform today</p>
        
        {error && <div className="error-msg">{error}</div>}
        
        <form onSubmit={onSubmit}>
          <input 
            type="text" 
            name="name" 
            placeholder="Full Name" 
            value={name} 
            onChange={onChange} 
            required 
          />
          <input 
            type="email" 
            name="email" 
            placeholder="Email Address" 
            value={email} 
            onChange={onChange} 
            required 
          />
          <input 
            type="password" 
            name="password" 
            placeholder="Password (min. 6 characters)" 
            value={password} 
            onChange={onChange} 
            required 
            minLength="6"
          />
          <button type="submit">Register Now</button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
