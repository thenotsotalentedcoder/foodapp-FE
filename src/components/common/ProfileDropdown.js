import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Icon from './Icon';
import { FiUser } from 'react-icons/fi';

const dropdownVariants = {
  hidden: { opacity: 0, scale: 0.95, y: -4 },
  visible: {
    opacity: 1, scale: 1, y: 0,
    transition: { duration: 0.15, ease: 'easeOut' },
  },
  exit: { opacity: 0, scale: 0.95, y: -4, transition: { duration: 0.1 } },
};

const ProfileDropdown = ({ isOpen, onClose, onLoginClick }) => {
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();

  const menuItems = [
    { icon: 'bag-outlined',  label: 'My Orders',   path: '/my-orders',    color: '#111111' },
    { icon: 'profile-icon',  label: 'Profile',     path: '/edit-profile', color: '#111111', useReact: true },
    { icon: 'countries',     label: 'Countries',   path: '/countries',    color: '#111111' },
    { icon: 'dollar-food',   label: 'Cuisines',    path: '/cuisines',     color: '#111111' },
    { icon: 'privacy',       label: 'Privacy',     path: '/privacy',      color: '#111111' },
    { icon: 'help',          label: 'Help Center', path: '/help',         color: '#111111' },
    { icon: 'terms',         label: 'Terms',       path: '/terms',        color: '#111111' },
    { icon: 'rate',          label: 'Rate Us',     path: '/rate-us',      color: '#111111' },
  ];

  const handleMenuClick = (path) => {
    navigate(path);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={onClose} />
          <motion.div
            className="absolute top-full right-0 mt-1.5 w-52 bg-white rounded-xl shadow-lg z-50 overflow-hidden border border-gray-100 py-1"
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {menuItems.map((item, index) => (
              <button
                key={index}
                onClick={() => handleMenuClick(item.path)}
                className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left"
              >
                {item.useReact
                  ? <FiUser size={16} color="#111111" />
                  : <Icon name={item.icon} size={16} color="#111111" />}
                <span className="text-sm text-gray-700">{item.label}</span>
              </button>
            ))}
            {isAuthenticated && (
              <>
                <div className="mx-3 my-1 border-t border-gray-100" />
                <button
                  onClick={() => { logout(); onClose(); navigate('/'); }}
                  className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-red-50 transition-colors text-left"
                >
                  <Icon name="logout" size={16} color="#ef4444" />
                  <span className="text-sm font-medium text-red-600">Logout</span>
                </button>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProfileDropdown;
