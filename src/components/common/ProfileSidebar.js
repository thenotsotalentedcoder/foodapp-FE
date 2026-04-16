import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Icon from './Icon';

const menuItems = [
  { icon: 'bag-outlined', label: 'My Orders', path: '/my-orders' },
  { icon: 'profile',      label: 'Profile',   path: '/edit-profile' },
  { icon: 'countries',    label: 'Countries', path: '/countries' },
  { icon: 'dollar-food',  label: 'Cuisines',  path: '/cuisines' },
  { icon: 'privacy',      label: 'Privacy',   path: '/privacy' },
  { icon: 'help',         label: 'Help Center', path: '/help' },
  { icon: 'terms',        label: 'Terms',     path: '/terms' },
  { icon: 'rate',         label: 'Rate Us',   path: '/rate-us' },
];

const ProfileSidebar = ({ onLoginClick }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, logout, user, customerDetails } = useAuth();

  const displayName = customerDetails
    ? `${customerDetails.firstName || ''} ${customerDetails.lastName || ''}`.trim()
    : user?.email || '';

  return (
    <aside
      style={{ width: '260px', minWidth: '260px' }}
      className="sticky top-0 h-screen bg-white border-r border-gray-100 flex flex-col py-6 px-4 shadow-sm"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 mb-8 px-2">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
          <img
            src={`${process.env.PUBLIC_URL}/assets/images/taste-app-home-logo.png`}
            alt="Taste"
            className="w-8 h-8 object-contain"
            onError={e => { e.target.style.display = 'none'; }}
          />
        </div>
        <span className="text-xl font-black text-primary italic" style={{ fontFamily: 'Urbanist, sans-serif' }}>
          TASTE
        </span>
      </div>

      {/* User info */}
      {isAuthenticated && displayName ? (
        <div className="flex items-center gap-3 mb-6 px-2 py-3 bg-pink-50 rounded-xl">
          <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-white text-sm font-bold">
              {displayName.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-sm text-gray-800 truncate">{displayName}</p>
            <p className="text-xs text-gray-400">Member</p>
          </div>
        </div>
      ) : null}

      {/* Nav items */}
      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors text-sm font-medium
                ${isActive
                  ? 'bg-pink-50 text-primary border-l-4 border-primary pl-2'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
            >
              <Icon name={item.icon} size={18} color={isActive ? '#ec4899' : '#6b7280'} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Logout */}
      {isAuthenticated && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <button
            onClick={() => { logout(); navigate('/'); }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
          >
            <Icon name="logout" size={18} color="#ef4444" />
            <span>Logout</span>
          </button>
        </div>
      )}
    </aside>
  );
};

export default ProfileSidebar;
