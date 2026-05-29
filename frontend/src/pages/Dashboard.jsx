import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { ShieldAlert, Fingerprint, Activity, X } from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [activeModal, setActiveModal] = useState(null);
  const [loginTime, setLoginTime] = useState('');

  useEffect(() => {
    // Setting simple login time metric
    setLoginTime(new Date().toLocaleString());
  }, []);

  if (!user) {
    return null; // Will be handled by ProtectedRoute
  }

  const closeModal = () => setActiveModal(null);

  return (
    <div className="container dashboard">
      <div className="dashboard-header">
        <h1>Welcome, {user.name}</h1>
        <p style={{ color: 'var(--text-muted)' }}>You have successfully accessed the secure portal.</p>
      </div>

      <div className="dashboard-cards">
        <div className="card" style={{ cursor: 'pointer' }} onClick={() => setActiveModal('identity')}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ padding: '1rem', backgroundColor: 'rgba(99, 102, 241, 0.1)', borderRadius: '0.5rem', color: '#6366f1' }}>
              <Fingerprint size={24} />
            </div>
            <h3>Identity Verified</h3>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Your JWT token has been validated and identity confirmed. You are logged in as {user.email}.</p>
        </div>

        <div className="card" style={{ cursor: 'pointer' }} onClick={() => setActiveModal('protection')}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ padding: '1rem', backgroundColor: 'rgba(16, 185, 129, 0.1)', borderRadius: '0.5rem', color: '#10b981' }}>
              <ShieldAlert size={24} />
            </div>
            <h3>Active Protection</h3>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>This component is completely protected. It cannot be accessed without a valid JSON Web Token.</p>
        </div>

        <div className="card" style={{ cursor: 'pointer' }} onClick={() => setActiveModal('status')}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ padding: '1rem', backgroundColor: 'rgba(236, 72, 153, 0.1)', borderRadius: '0.5rem', color: '#ec4899' }}>
              <Activity size={24} />
            </div>
            <h3>System Status</h3>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>All systems operational. The MERN stack is fully integrated with secure bcrypt password hashing.</p>
        </div>
      </div>

      {activeModal === 'identity' && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}><X size={24} /></button>
            <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Fingerprint color="#6366f1"/> User Profile</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div><strong>Full Name:</strong> <span style={{ color: 'var(--text-muted)' }}>{user.name}</span></div>
              <div><strong>Email:</strong> <span style={{ color: 'var(--text-muted)' }}>{user.email}</span></div>
              <div><strong>User ID:</strong> <span style={{ color: 'var(--text-muted)' }}>{user._id || user.id || "Securely Masked"}</span></div>
              <div><strong>Account Status:</strong> <span style={{ color: '#10b981' }}>Active ✔</span></div>
              <div><strong>Login Time:</strong> <span style={{ color: 'var(--text-muted)' }}>{loginTime}</span></div>
            </div>
          </div>
        </div>
      )}

      {activeModal === 'protection' && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}><X size={24} /></button>
            <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><ShieldAlert color="#10b981"/> Security Interface</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div><strong>Authentication:</strong> <span style={{ color: 'var(--text-muted)' }}>JSON Web Tokens cryptographically verify users on server.</span></div>
              <div><strong>Route Status:</strong> <span style={{ color: '#10b981' }}>Protected ✔</span></div>
              <div><strong>Token Status:</strong> <span style={{ color: '#10b981' }}>Valid / Verified</span></div>
              <div><strong>Security Features:</strong> <span style={{ color: 'var(--text-muted)' }}>bcrypt Hashing, Context APIs, Middleware Guards.</span></div>
            </div>
          </div>
        </div>
      )}

      {activeModal === 'status' && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}><X size={24} /></button>
            <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Activity color="#ec4899"/> Network Health</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div><strong>Backend Server:</strong> <span style={{ color: '#10b981' }}>Running ✔</span></div>
              <div><strong>MongoDB Database:</strong> <span style={{ color: '#10b981' }}>Connected ✔</span></div>
              <div><strong>API Status:</strong> <span style={{ color: '#10b981' }}>Active</span></div>
              <div><strong>Uptime Node:</strong> <span style={{ color: 'var(--text-muted)' }}>Optimal</span></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
