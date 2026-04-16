import React, { useState } from 'react';
import { motion } from 'framer-motion';

const OfferCard = ({
  imageUrl,
  title,
  discount,
  onClick,
  className = '',
}) => {
  const [imageError, setImageError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.div
      className={`flex-shrink-0 rounded-2xl overflow-hidden shadow-card cursor-pointer ${className}`}
      style={{ width: '220px', height: '180px' }}
      onClick={onClick}
      whileHover={{ scale: 1.03, boxShadow: '0 15px 30px rgba(0,0,0,0.12)' }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      {!imageError && imageUrl ? (
        <div className="relative w-full h-full">
          {!loaded && (
            <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer"
              style={{ backgroundSize: '200% 100%' }}
            />
          )}
          <img
            src={imageUrl}
            alt={title || "Special offer"}
            className={`w-full h-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
            onError={() => setImageError(true)}
            onLoad={() => setLoaded(true)}
            loading="lazy"
          />
          {title && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
              <p className="text-white text-xs font-bold truncate">{title}</p>
            </div>
          )}
        </div>
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center text-white p-4 text-center"
          style={{ background: 'linear-gradient(135deg, #FA6698 0%, #BF326F 100%)' }}
        >
          <span className="text-lg font-black uppercase tracking-tight">{title || 'Special Offer'}</span>
          {discount > 0 && <span className="text-3xl font-black mt-1">{discount}% OFF</span>}
          {!discount && <span className="text-xl font-bold mt-1">Order Now</span>}
        </div>
      )}
    </motion.div>
  );
};

export default OfferCard;
