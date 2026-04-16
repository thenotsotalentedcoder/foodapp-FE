import React, { useState } from 'react';
import { motion } from 'framer-motion';

const CuisineCard = ({
  name,
  imageUrl,
  onClick,
  className = '',
}) => {
  const [imageError, setImageError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.div
      className={`flex flex-col items-center cursor-pointer flex-shrink-0 ${className}`}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      <div className="w-32 h-28 rounded-2xl overflow-hidden mb-2 shadow-card relative group ring-2 ring-transparent hover:ring-primary/30 transition-all duration-300">
        {!imageError ? (
          <>
            {!loaded && (
              <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer"
                style={{ backgroundSize: '200% 100%' }}
              />
            )}
            <img
              src={imageUrl}
              alt={name}
              className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${loaded ? 'opacity-100' : 'opacity-0'}`}
              onError={() => setImageError(true)}
              onLoad={() => setLoaded(true)}
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-2">
              <span className="text-white text-xs font-bold drop-shadow-lg">{name}</span>
            </div>
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white text-3xl bg-gradient-to-br from-primary to-primaryDark">
            🍽️
          </div>
        )}
      </div>

      <p className="text-sm font-semibold text-gray-800 text-center max-w-[128px] leading-tight">
        {name}
      </p>
    </motion.div>
  );
};

export default CuisineCard;
