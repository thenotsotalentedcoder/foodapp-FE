import React from 'react';

/**
 * Icon component that uses SVG assets from the Flutter app
 * Falls back to inline SVG or text for icons not yet available
 */
const Icon = ({
  name,
  size = 24,
  color = 'currentColor',
  className = '',
  onClick,
  style = {}
}) => {
  // Get the actual color value
  const getColor = () => {
    if (color === 'primary') return '#FA6698';
    if (color === 'white') return '#FFFFFF';
    if (color === 'black') return '#212121';
    if (color === 'grey') return '#9E9E9E';
    return color;
  };

  const iconColor = getColor();

  // Map icon names to SVG file names
  const iconFileMap = {
    // Navigation
    'home': 'home.svg',
    'cart': 'cart.svg',
    'profile': 'profile.svg',

    // Common
    'location': 'location.svg',
    'search': 'search.svg',
    'options': 'options.svg',
    'tune': 'tune.svg',
    'delete': 'Delete.svg',
    'right': 'right.svg',
    'arrow_right': 'arrow_right.svg',

    // Feature icons
    'countries': 'countries.svg',
    'one-day-to-week': 'one-day-to-week.svg',
    'dollar-food': 'dollar-food.svg',
    'dollarFoods': 'dollarFoods.svg',
    'offers': 'offers.svg',

    // Profile menu
    'logout': 'logout.svg',
    'privacy': 'privacy.svg',
    'terms': 'terms.svg',
    'rate': 'rate.svg',
    'report': 'report.svg',
    'help': 'help.svg',
    'wallet': 'wallet.svg',
    'bag-outlined': 'Bag_outlined.svg',

    // Social
    'google': 'google.svg',
    'facebook': 'fb.svg',
    'apple': 'apple.svg',

    // Actions
    'heart-filled': 'heart_filled.svg',
    'favorite': 'favorite.svg',
    'heart': 'heart.svg',
  };

  const svgFileName = iconFileMap[name];

  // If we have an SVG file, use it
  if (svgFileName) {
    return (
      <img
        src={`${process.env.PUBLIC_URL}/assets/icons/${svgFileName}`}
        alt={name}
        width={size}
        height={size}
        className={className}
        onClick={onClick}
        style={{
          cursor: onClick ? 'pointer' : 'default',
          objectFit: 'contain',
          filter: color === 'white' ? 'brightness(0) invert(1)' :
                  color === 'primary' ? 'brightness(0) saturate(100%) invert(52%) sepia(78%) saturate(1621%) hue-rotate(305deg) brightness(100%) contrast(97%)' :
                  color === 'grey' ? 'brightness(0) saturate(100%) invert(70%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(95%) contrast(88%)' :
                  (color === 'black' || color === '#111111' || color === '#212121') ? 'brightness(0) saturate(100%)' :
                  'none',
          ...style
        }}
        onError={(e) => {
          console.warn(`Failed to load icon: ${svgFileName}`);
          e.target.style.display = 'none';
        }}
      />
    );
  }

  // Fallback for icons not yet mapped
  console.warn(`Icon "${name}" not found in iconFileMap`);
  return (
    <div
      className={className}
      onClick={onClick}
      style={{
        width: size,
        height: size,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: iconColor,
        cursor: onClick ? 'pointer' : 'default',
        ...style
      }}
    >
      ?
    </div>
  );
};

export default Icon;
