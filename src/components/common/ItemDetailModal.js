import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiMinus, FiPlus } from 'react-icons/fi';
import AnimatedImage from './AnimatedImage';

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 300, damping: 25 },
  },
  exit: { opacity: 0, scale: 0.95, y: 20, transition: { duration: 0.2 } },
};

const ItemDetailModal = ({ item, restaurant, onClose, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [unavailableAction, setUnavailableAction] = useState('remove');

  if (!item) return null;

  const handleAddToCart = () => {
    onAddToCart({
      ...item,
      quantity,
      selectedOptions,
      specialInstructions: specialInstructions.trim(),
      unavailableAction
    });
    onClose();
  };

  const handleOptionSelect = (optionGroup, option) => {
    setSelectedOptions({
      ...selectedOptions,
      [optionGroup]: option
    });
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        variants={backdropVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
        onClick={onClose}
      >
        <motion.div
          className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-modal"
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative h-64 bg-gray-200 overflow-hidden">
            <AnimatedImage
              src={item.imageUrl || item.image}
              alt={item.name}
              className="w-full h-full"
            />
            <motion.button
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FiX className="w-6 h-6" />
            </motion.button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{item.name}</h2>
            <p className="text-gray-600 mb-4">{item.description}</p>
            <p className="text-2xl font-bold text-primary mb-6">
              ${item.price?.toFixed(2) || '0.00'}
            </p>

            {item.options && item.options.length > 0 && (
              <div className="mb-6">
                {item.options.map((optionGroup, idx) => (
                  <div key={idx} className="mb-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-bold text-gray-900">{optionGroup.name}</h3>
                      {optionGroup.required && (
                        <span className="px-3 py-1 bg-primary text-white text-xs font-semibold rounded-full">
                          Required
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 mb-3">Select {optionGroup.selectCount || 1}</p>

                    <div className="bg-primaryLight rounded-2xl p-4 space-y-3">
                      {optionGroup.items.map((option, optIdx) => (
                        <label
                          key={optIdx}
                          className="flex items-center justify-between cursor-pointer hover:bg-pink-100 p-3 rounded-xl transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name={optionGroup.name}
                              checked={selectedOptions[optionGroup.name] === option.name}
                              onChange={() => handleOptionSelect(optionGroup.name, option.name)}
                              className="w-5 h-5 text-primary"
                            />
                            <span className="font-medium text-gray-800">{option.name}</span>
                          </div>
                          <span className="text-gray-600 font-semibold">{option.price}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Special instructions</h3>
              <p className="text-sm text-gray-500 mb-3">
                Special requests are subject to the restaurant's approval. Tell us here!
              </p>
              <textarea
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder="e.g. No mayo"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-shadow resize-none"
                rows="3"
              />
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">If this item is not available</h3>
              <select
                value={unavailableAction}
                onChange={(e) => setUnavailableAction(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-shadow"
              >
                <option value="remove">Remove it from my order</option>
                <option value="contact">Contact me</option>
                <option value="substitute">Choose a substitute</option>
              </select>
            </div>
          </div>

          <div className="border-t border-gray-200 p-6 bg-white">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <motion.button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FiMinus className="w-5 h-5" />
                </motion.button>
                <span className="font-bold text-xl w-8 text-center">{quantity}</span>
                <motion.button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FiPlus className="w-5 h-5" />
                </motion.button>
              </div>

              <motion.button
                onClick={handleAddToCart}
                className="flex-1 bg-primary text-white py-4 rounded-xl font-bold text-lg shadow-button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Add to cart
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ItemDetailModal;
