import React, { useContext, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Dashboard from './pages/Dashboard';
import { AuthProvider, AuthContext } from './context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading...</div>;
  }

  return user ? children : <Navigate to="/login" />;
};

function App() {
  const [showBlackout, setShowBlackout] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowBlackout(false);
    }, 2000); // 2 second blackout effect
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="bg-animation">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>
      <div className={`blackout-overlay ${!showBlackout ? 'fade-out' : ''}`}>
        <div className="blackout-loader">
          <h1>Initializing System</h1>
          <div className="loader-line"></div>
        </div>
      </div>
      <Router>
      <AuthProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </AuthProvider>
    </Router>
    </>
  );
}

export default App;
