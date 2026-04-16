import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import LoginModal from './LoginModal';
import SignUpModal from './SignUpModal';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();
  const [showLogin, setShowLogin] = useState(true);
  const [showSignUp, setShowSignUp] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <>
        {showLogin && !showSignUp && (
          <LoginModal
            onClose={() => navigate(-1)}
            onSuccess={() => {
              setShowLogin(false);
              // Re-render will now show children since isAuthenticated is true
            }}
            onSwitchToSignUp={() => {
              setShowLogin(false);
              setShowSignUp(true);
            }}
          />
        )}
        {showSignUp && (
          <SignUpModal
            onClose={() => navigate(-1)}
            onSuccess={() => {
              setShowSignUp(false);
            }}
          />
        )}
      </>
    );
  }

  return children;
};

export default ProtectedRoute;
