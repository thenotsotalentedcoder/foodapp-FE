import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

const DealCard = ({ deal, onClick, width = '280px' }) => {
  return (
    <motion.div
      className="flex-shrink-0 bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 cursor-pointer"
      style={{ width }}
      onClick={onClick}
      whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)' }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <div className="relative h-40 bg-gray-100 overflow-hidden">
        {deal.imageUrl ? (
          <img src={deal.imageUrl} alt={deal.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl">🎁</div>
        )}
        <div className="absolute top-3 left-3 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-lg shadow-sm tracking-uppercase">
          DEAL OF THE DAY
        </div>
        {deal.discount > 0 && (
          <div className="absolute top-3 right-3 bg-green-500 text-white text-[10px] font-bold px-2 py-1 rounded-lg shadow-sm">
            -{deal.discount}%
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-bold text-gray-800 truncate mb-1 text-base">{deal.name}</h3>
        <p className="text-xs text-gray-400 line-clamp-1 mb-3">{deal.description || 'Limited time offer'}</p>
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-primary font-bold text-lg leading-none">${deal.price}</span>
            {deal.originalPrice > deal.price && (
              <span className="text-gray-400 text-[10px] line-through">${deal.originalPrice}</span>
            )}
          </div>
          <motion.div 
            className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary"
            whileHover={{ x: 3, backgroundColor: '#BF326F', color: '#fff' }}
          >
            <FiArrowRight className="w-4 h-4" />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default DealCard;
