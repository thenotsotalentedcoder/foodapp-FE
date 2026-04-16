import React from 'react';
import { motion } from 'framer-motion';
import { FiStar, FiClock } from 'react-icons/fi';
import AnimatedImage from '../common/AnimatedImage';

const RestaurantCard = ({
  restaurant,
  onClick,
  onFavoriteClick,
  isFavorite = false,
  width = '320px',
  className = '',
}) => {
  const {
    name,
    image,
    imageUrl,
    rating = 0,
    deliveryTime = '30-45 min',
    deliveryFee = 0,
    cuisine,
    distance,
  } = restaurant;

  const displayImage = imageUrl || image;

  return (
    <motion.div
      className={`bg-white rounded-2xl overflow-hidden shadow-card flex-shrink-0 cursor-pointer ${className}`}
      style={{ width }}
      onClick={onClick}
      whileHover={{ y: -6, boxShadow: '0 15px 30px rgba(0,0,0,0.12)' }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <div className="relative h-36 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-primaryDark z-10" />
        <AnimatedImage
          src={displayImage}
          alt={name}
          className="w-full h-full"
        />
      </div>

      <div className="p-4">
        <h3 className="font-bold text-gray-800 text-lg mb-1 truncate">{name}</h3>
        {cuisine && <p className="text-primary font-medium text-sm mb-3">{cuisine}</p>}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <FiStar className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="font-semibold text-gray-800">{rating}</span>
            </div>
            <div className="flex items-center gap-1 text-gray-500">
              <FiClock className="w-4 h-4" />
              <span>{deliveryTime}</span>
            </div>
          </div>
          <div className="text-right">
            {distance && <p className="text-gray-500 text-xs">{distance}</p>}
            <p className="text-primary font-semibold text-xs">Delivery ${typeof deliveryFee === 'number' ? deliveryFee.toFixed(2) : deliveryFee}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default RestaurantCard;
