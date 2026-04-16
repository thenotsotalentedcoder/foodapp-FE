import React from 'react';
import { FiChevronRight } from 'react-icons/fi';
import Icon from '../common/Icon';

/**
 * ProfileOptionCard component matching Flutter's ProfileOptionsCard widget
 * Used in Profile screen menu list
 */
const ProfileOptionCard = ({
  icon,
  text,
  extraText,
  onClick,
  className = '',
}) => {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors ${className}`}
    >
      <div className="flex items-center gap-4">
        {/* Icon */}
        <div className="w-6 h-6 flex items-center justify-center">
          <Icon name={icon} size={20} color="black" />
        </div>
        
        {/* Text */}
        <span className="font-semibold text-gray-800 text-base">
          {text}
        </span>
      </div>
      
      <div className="flex items-center gap-2">
        {/* Extra Text (optional) */}
        {extraText && (
          <span className="text-gray-500 text-sm">
            {extraText}
          </span>
        )}
        
        {/* Chevron */}
        <FiChevronRight className="w-5 h-5 text-gray-800" />
      </div>
    </button>
  );
};

export default ProfileOptionCard;
