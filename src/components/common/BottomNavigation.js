import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const BottomNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { getCartItemCount } = useCart();
  const cartItemCount = getCartItemCount();

  const navItems = [
    { path: '/home', icon: 'home.svg', label: 'Home' },
    { path: '/cart', icon: 'cart.svg', label: 'Cart' },
    { path: '/profile', icon: 'profile.svg', label: 'Profile' }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 w-full z-50">
      <div className="bg-white rounded-t-3xl px-6 py-2.5 shadow-nav border-t border-gray-100">
        <div className="flex justify-around items-center max-w-md mx-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <motion.button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="flex flex-col items-center py-1.5 px-4 relative"
                whileTap={{ scale: 0.85 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              >
                <div className="relative">
                  <motion.img
                    src={`${process.env.PUBLIC_URL}/assets/icons/${item.icon}`}
                    alt={item.label}
                    width={22}
                    height={22}
                    animate={isActive ? { scale: 1.15 } : { scale: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                    style={{
                      filter: isActive
                        ? 'brightness(0) saturate(100%) invert(52%) sepia(78%) saturate(1621%) hue-rotate(305deg) brightness(100%) contrast(97%)'
                        : 'brightness(0) saturate(100%) invert(48%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(92%) contrast(88%)',
                      objectFit: 'contain',
                    }}
                  />

                  {item.path === '/cart' && cartItemCount > 0 && (
                    <motion.div
                      className="absolute -top-1.5 -right-1.5 bg-primary text-white text-[9px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center ring-2 ring-white"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                    >
                      {cartItemCount > 9 ? '9+' : cartItemCount}
                    </motion.div>
                  )}
                </div>

                <span className={`text-[11px] mt-0.5 font-semibold transition-colors ${isActive ? 'text-primary' : 'text-gray-500'}`}>
                  {item.label}
                </span>

                {isActive && (
                  <motion.div
                    className="absolute -bottom-1 w-5 h-0.5 bg-primary rounded-full"
                    layoutId="activeTab"
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BottomNavigation;
