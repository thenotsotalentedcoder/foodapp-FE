import React from 'react';
import ReactDOM from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const panelVariants = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: { type: 'spring', stiffness: 300, damping: 30 },
  },
  exit: {
    x: '100%',
    transition: { type: 'spring', stiffness: 300, damping: 30 },
  },
};

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

const itemVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.05, duration: 0.3, ease: 'easeOut' },
  }),
};

const CartSidePanel = () => {
  const navigate = useNavigate();
  const {
    cartItems, updateQuantity, getCartTotal, isCartOpen, setIsCartOpen,
    closeScheduledCart, getScheduledButtonLabel,
  } = useCart();

  const scheduledLabel = getScheduledButtonLabel();

  const handleUpdateQuantity = (id, change) => {
    const item = cartItems.find(item => item.id === id);
    if (item) updateQuantity(id, item.quantity + change);
  };

  const handleRemoveItem = (id) => updateQuantity(id, 0);

  const subtotal = getCartTotal();
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return ReactDOM.createPortal(
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/30 z-[110]"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setIsCartOpen(false)}
          />

          <motion.div
            className="fixed top-0 right-0 h-full w-full md:w-1/2 bg-white z-[120] shadow-2xl flex flex-col"
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="bg-white px-6 py-4 shadow-sm flex items-center justify-between border-b">
              <h2 className="text-2xl font-bold text-gray-800">Your Cart</h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <FiX className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cartItems.length === 0 ? (
                <div className="flex items-center justify-center h-full">
                  <p className="text-gray-500 text-center">Your cart is empty</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {cartItems.map((item, index) => (
                    <motion.div
                      key={item.id}
                      custom={index}
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                      className="bg-gray-50 rounded-xl p-4 shadow-sm"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center text-2xl overflow-hidden flex-shrink-0">
                          {item.imageUrl ? (
                            <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                          ) : (
                            item.image || '🍽️'
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-gray-800">{item.name}</h3>
                          <p className="text-xs text-gray-500 truncate">{item.restaurant}</p>
                          {item.specialInstructions && (
                            <p className="text-xs text-primary mt-0.5 italic">Note: {item.specialInstructions}</p>
                          )}
                          <p className="font-bold text-primary mt-1">${item.price.toFixed(2)}</p>
                        </div>

                        <div className="flex items-center gap-2">
                          <motion.button
                            onClick={() => handleUpdateQuantity(item.id, -1)}
                            className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center"
                            whileTap={{ scale: 0.85 }}
                          >
                            <FiMinus className="w-3 h-3 text-gray-600" />
                          </motion.button>
                          <span className="font-bold text-gray-800 w-5 text-center text-sm">{item.quantity}</span>
                          <motion.button
                            onClick={() => handleUpdateQuantity(item.id, 1)}
                            className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center"
                            whileTap={{ scale: 0.85 }}
                          >
                            <FiPlus className="w-3 h-3" />
                          </motion.button>
                        </div>

                        <motion.button
                          onClick={() => handleRemoveItem(item.id)}
                          className="w-7 h-7 rounded-full bg-red-100 text-red-500 flex items-center justify-center flex-shrink-0"
                          whileHover={{ scale: 1.15, backgroundColor: '#fecaca' }}
                          whileTap={{ scale: 0.85 }}
                        >
                          <FiTrash2 className="w-3 h-3" />
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="px-6 py-4 border-t bg-white">
                <div className="bg-gray-50 rounded-xl p-4 mb-4">
                  <h3 className="font-bold text-gray-800 text-lg mb-3">Order Summary</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Subtotal</span>
                      <span className="text-gray-800 font-medium">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Delivery Fee</span>
                      <span className="text-gray-800 font-medium">At checkout</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Tax</span>
                      <span className="text-gray-800 font-medium">${tax.toFixed(2)}</span>
                    </div>
                    <hr className="border-gray-200 my-2" />
                    <div className="flex justify-between">
                      <span className="font-bold text-gray-800 text-lg">Total</span>
                      <span className="font-bold text-primary text-lg">${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                {scheduledLabel ? (
                  <motion.button
                    onClick={() => { closeScheduledCart(); navigate('/'); }}
                    className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg shadow-button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Schedule for {scheduledLabel}
                  </motion.button>
                ) : (
                  <motion.button
                    onClick={() => { setIsCartOpen(false); navigate('/checkout'); }}
                    className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg shadow-button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Proceed to Checkout
                  </motion.button>
                )}
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default CartSidePanel;
