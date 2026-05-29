import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem', background: 'linear-gradient(to right, #6366f1, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        Next-Gen Security
      </h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', marginBottom: '2rem', maxWidth: '600px', textAlign: 'center' }}>
        Experience military-grade authentication powered by JWT and bcrypt on the modern MERN stack.
      </p>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <Link to="/register" style={{ backgroundColor: 'var(--primary-color)', color: 'white', padding: '0.75rem 1.5rem', borderRadius: '0.5rem', fontWeight: 600 }}>Get Started</Link>
        <Link to="/login" style={{ backgroundColor: 'transparent', color: 'var(--primary-color)', padding: '0.75rem 1.5rem', borderRadius: '0.5rem', fontWeight: 600, border: '1px solid var(--primary-color)' }}>Login to Account</Link>
      </div>
    </div>
  );
};

export default Home;
