import React from 'react';
import { motion } from 'framer-motion';

const CustomButton = ({
  text,
  onClick,
  width = 'auto',
  backgroundColor = '#FA6698',
  textColor = '#FFFFFF',
  borderColor,
  borderRadius = 18,
  paddingVert = 15,
  paddingHorz = 24,
  textBold = false,
  textSize = 16,
  isLoading = false,
  disabled = false,
  icon,
  iconPosition = 'left',
  className = '',
  fullWidth = false,
  variant = 'filled',
}) => {
  const getStyles = () => {
    const base = {
      width: fullWidth ? '100%' : width,
      padding: `${paddingVert}px ${paddingHorz}px`,
      borderRadius: `${borderRadius}px`,
      fontSize: `${textSize}px`,
      fontWeight: textBold ? '700' : '600',
      cursor: disabled || isLoading ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.6 : 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
    };

    switch (variant) {
      case 'outlined':
        return {
          ...base,
          backgroundColor: 'transparent',
          color: backgroundColor,
          border: `2px solid ${borderColor || backgroundColor}`,
        };
      case 'ghost':
        return {
          ...base,
          backgroundColor: `${backgroundColor}20`,
          color: backgroundColor,
          border: 'none',
        };
      case 'filled':
      default:
        return {
          ...base,
          backgroundColor: backgroundColor,
          color: textColor,
          border: borderColor ? `2px solid ${borderColor}` : 'none',
          boxShadow: '0 4px 12px rgba(250, 102, 152, 0.3)',
        };
    }
  };

  const handleClick = (e) => {
    if (!disabled && !isLoading && onClick) {
      onClick(e);
    }
  };

  return (
    <motion.button
      onClick={handleClick}
      disabled={disabled || isLoading}
      className={className}
      style={getStyles()}
      whileHover={!disabled && !isLoading ? { scale: 1.02, opacity: 0.95 } : {}}
      whileTap={!disabled && !isLoading ? { scale: 0.97 } : {}}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      {isLoading ? (
        <div className="flex items-center gap-2">
          <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span>Loading...</span>
        </div>
      ) : (
        <>
          {icon && iconPosition === 'left' && icon}
          <span>{text}</span>
          {icon && iconPosition === 'right' && icon}
        </>
      )}
    </motion.button>
  );
};

export default CustomButton;
