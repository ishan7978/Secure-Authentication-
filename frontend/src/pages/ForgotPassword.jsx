import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
  const [formData, setFormData] = useState({ email: '', newPassword: '' });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const { resetPasswordUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const { email, newPassword } = formData;

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    try {
      const msg = await resetPasswordUser(email, newPassword);
      setSuccess(msg);
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    } catch (err) {
      setError(err);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Reset Password</h2>
        <p className="auth-subtitle">Set a new password for your account</p>
        
        {error && <div className="error-msg">{error}</div>}
        {success && <div className="error-msg" style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}>{success}</div>}
        
        <form onSubmit={onSubmit}>
          <input 
            type="email" 
            name="email" 
            placeholder="Account Email Address" 
            value={email} 
            onChange={onChange} 
            required 
          />
          <input 
            type="password" 
            name="newPassword" 
            placeholder="New Password (min. 6 characters)" 
            value={newPassword} 
            onChange={onChange} 
            required 
            minLength="6"
          />
          <button type="submit">Update Password</button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          Remember your password? <Link to="/login">Log in here</Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
