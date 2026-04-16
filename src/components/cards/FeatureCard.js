import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../common/Icon';

const FeatureCard = ({
  icon,
  title,
  subtitle,
  onClick,
  isActive = false,
  className = '',
}) => {
  return (
    <motion.div
      className={`flex flex-col items-center cursor-pointer ${className}`}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      <motion.div
        className={`
          w-20 h-20 rounded-2xl flex items-center justify-center mb-3
          shadow-card transition-colors duration-300
          ${isActive ? 'bg-primary' : 'bg-primaryLight hover:bg-pink-100'}
        `}
        whileHover={{ rotate: [0, -4, 4, 0] }}
        transition={{ duration: 0.4 }}
      >
        <Icon
          name={icon}
          size={36}
          color={isActive ? 'white' : 'primary'}
        />
      </motion.div>

      <p className="text-sm font-bold text-gray-800 text-center leading-tight">
        {title}
      </p>

      {subtitle && (
        <p className="text-xs text-primary text-center mt-1 font-medium">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default FeatureCard;
