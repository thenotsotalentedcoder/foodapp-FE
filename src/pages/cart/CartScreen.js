import React from 'react';
import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import BottomNavigation from '../../components/common/BottomNavigation';
import CustomButton from '../../components/common/CustomButton';
import EmptyState from '../../components/common/EmptyState';
import { useCart } from '../../context/CartContext';

import HomeButton from '../../components/common/HomeButton';

const CartScreen = () => {
  const navigate = useNavigate();
  const { cartItems, updateQuantity, removeFromCart, getCartTotal, scheduledDates, allScheduledDatesFilled } = useCart();

  const handleUpdateQuantity = (id, change) => {
    const item = cartItems.find(item => item.id === id);
    if (item) {
      updateQuantity(id, item.quantity + change);
    }
  };

  const handleRemoveItem = (id) => {
    const item = cartItems.find(item => item.id === id);
    if (item) {
      updateQuantity(id, 0);
    }
  };

  const isScheduledMode = scheduledDates.length > 0;
  const canCheckout = !isScheduledMode || allScheduledDatesFilled();

  const subtotal = getCartTotal();
  const deliveryFee = 0;
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <div className="bg-white px-4 py-4 shadow-sm sticky top-0 z-10 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-800">Cart</h1>
          <HomeButton />
        </div>
      </div>

      {cartItems.length === 0 ? (
        /* Empty State */
        <div className="flex-1 flex items-center justify-center">
          <EmptyState
            title="Empty List"
            subtitle="You don't have on going orders at this time. Start searching for items now by clicking the button below."
            showButton={true}
            buttonText="Search"
            onButtonClick={() => navigate('/home')}
          />
        </div>
      ) : (
        <>
          {/* Cart Items */}
          <div className="flex-1 px-4 py-4 overflow-y-auto">
            {cartItems.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl p-4 mb-3 shadow-md">
                <div className="flex items-center gap-3">
                  {/* Item Image */}
                  <div className="w-20 h-20 bg-gray-100 rounded-xl flex items-center justify-center text-3xl overflow-hidden">
                    {item.imageUrl ? (
                      <img 
                        src={item.imageUrl} 
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      item.image || '🍽️'
                    )}
                  </div>
                  
                  {/* Item Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-800 text-lg">{item.name}</h3>
                    <p className="text-sm text-gray-500 truncate">{item.restaurant}</p>
                    <p className="font-bold text-primary text-lg mt-1">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>
                  
                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleUpdateQuantity(item.id, -1)}
                      className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                    >
                      <FiMinus className="w-4 h-4 text-gray-600" />
                    </button>
                    <span className="font-bold text-gray-800 w-6 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => handleUpdateQuantity(item.id, 1)}
                      className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center hover:opacity-90 transition-opacity"
                    >
                      <FiPlus className="w-4 h-4" />
                    </button>
                  </div>
                  
                  {/* Delete Button */}
                  <button
                    onClick={() => handleRemoveItem(item.id)}
                    className="w-8 h-8 rounded-full bg-red-100 text-red-500 flex items-center justify-center ml-1 hover:bg-red-200 transition-colors"
                  >
                    <FiTrash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="px-4 pb-24">
            <div className="bg-white rounded-2xl p-4 shadow-md">
              <h3 className="font-bold text-gray-800 text-lg mb-4">Order Summary</h3>
              
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="text-gray-800 font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Delivery Fee</span>
                  <span className="text-gray-800 font-medium">Calculated at checkout</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Tax</span>
                  <span className="text-gray-800 font-medium">${tax.toFixed(2)}</span>
                </div>
                
                <hr className="border-gray-100" />
                
                <div className="flex justify-between">
                  <span className="font-bold text-gray-800 text-lg">Total</span>
                  <span className="font-bold text-primary text-lg">${total.toFixed(2)}</span>
                </div>
              </div>
              
              <div className="mt-6">
                <CustomButton
                  text={canCheckout ? 'Proceed to Checkout' : 'Complete All Scheduled Carts First'}
                  onClick={() => canCheckout && navigate('/checkout')}
                  fullWidth
                  textBold
                  paddingVert={16}
                  disabled={!canCheckout}
                />
              </div>
            </div>
          </div>
        </>
      )}

      <BottomNavigation />
    </div>
  );
};

export default CartScreen;
