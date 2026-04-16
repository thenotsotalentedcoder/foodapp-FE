import React from 'react';
import CustomButton from './CustomButton';

/**
 * EmptyState component matching Flutter's EmptyCollectionScreen widget
 * Used for empty cart, empty orders, etc.
 */
const EmptyState = ({
  title = 'Empty List',
  subtitle = "You don't have any items at this time.",
  icon = '📋',
  showButton = false,
  buttonText = 'Search',
  onButtonClick,
  className = '',
}) => {
  return (
    <div className={`flex flex-col items-center justify-center px-6 py-8 ${className}`}>
      {/* Icon/Illustration */}
      <div className="mb-6 relative">
        {/* Clipboard-like illustration using CSS */}
        <div className="relative">
          {/* Back clipboard */}
          <div 
            className="w-32 h-40 bg-gray-100 rounded-xl border-2 border-gray-200 transform -rotate-6 absolute -left-4 top-2"
            style={{ boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}
          >
            <div className="w-6 h-3 bg-orange-400 rounded-full mx-auto -mt-1.5" />
          </div>
          
          {/* Middle clipboard */}
          <div 
            className="w-32 h-40 bg-gray-50 rounded-xl border-2 border-gray-200 transform rotate-3 absolute -left-2 top-1"
            style={{ boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}
          >
            <div className="w-6 h-3 bg-orange-400 rounded-full mx-auto -mt-1.5" />
          </div>
          
          {/* Front clipboard */}
          <div 
            className="w-32 h-40 bg-white rounded-xl border-2 border-gray-200 relative"
            style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
          >
            <div className="w-6 h-3 bg-orange-400 rounded-full mx-auto -mt-1.5" />
            <div className="p-4 pt-6">
              <div className="w-full h-3 bg-gray-100 rounded mb-2" />
              <div className="w-3/4 h-3 bg-gray-100 rounded mb-2" />
              <div className="w-1/2 h-3 bg-gray-100 rounded" />
            </div>
          </div>
        </div>
      </div>

      {/* Title */}
      <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
        {title}
      </h2>

      {/* Subtitle */}
      <p className="text-gray-500 text-center mb-6 max-w-xs leading-relaxed">
        {subtitle}
      </p>

      {/* Optional Button */}
      {showButton && (
        <CustomButton
          text={buttonText}
          onClick={onButtonClick}
          width="70%"
          textBold
          paddingVert={16}
        />
      )}
    </div>
  );
};

export default EmptyState;
