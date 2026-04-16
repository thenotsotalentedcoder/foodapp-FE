import React, { useState } from 'react';
import { FiArrowLeft, FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import { useNavigate, useLocation } from 'react-router-dom';
import CustomButton from '../../components/common/CustomButton';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

const ScheduledOrderDetailScreen = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { addToast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  
  const { updateScheduledOrderItems, removeScheduledOrder } = useCart();
  const scheduledOrder = location.state?.scheduledOrder;

  if (!scheduledOrder) {
    return (
      <div className="min-h-screen bg-gray-100 flex flex-col">
        <div className="bg-white px-4 py-4 shadow-sm flex items-center">
          <button onClick={() => navigate(-1)} className="mr-4">
            <FiArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-semibold">Scheduled Order</h1>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-500">Order not found</p>
        </div>
      </div>
    );
  }

  const handleUpdateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(itemId);
      return;
    }
    
    const updatedItems = scheduledOrder.items.map(item =>
      item.id === itemId
        ? { ...item, quantity: newQuantity }
        : item
    );
    
    updateScheduledOrderItems(scheduledOrder.dateStr, updatedItems);
  };

  const handleRemoveItem = (itemId) => {
    const updatedItems = scheduledOrder.items.filter(item => item.id !== itemId);
    
    if (updatedItems.length === 0) {
      if (window.confirm('This will delete the entire scheduled order. Continue?')) {
        removeScheduledOrder(scheduledOrder.dateStr);
        navigate(-1);
      }
    } else {
      updateScheduledOrderItems(scheduledOrder.dateStr, updatedItems);
    }
  };

  const handleDeleteOrder = () => {
    if (window.confirm('Are you sure you want to delete this entire scheduled order?')) {
      removeScheduledOrder(scheduledOrder.dateStr);
      addToast('Scheduled order deleted', 'success');
      navigate('/home');
    }
  };

  const subtotal = scheduledOrder.total;
  const deliveryFee = 2.99;
  const tax = subtotal * 0.08;
  const total = subtotal + deliveryFee + tax;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <div className="bg-white px-4 py-4 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="">
            <FiArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-xl font-semibold">Scheduled Order</h1>
            <p className="text-sm text-gray-500">
              {scheduledOrder.formattedDate.day}, {scheduledOrder.formattedDate.month} {scheduledOrder.formattedDate.date}
            </p>
          </div>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className={`px-4 py-2 rounded-lg font-semibold text-sm transition-colors ${
            isEditing
              ? 'bg-green-100 text-green-700 hover:bg-green-200'
              : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
          }`}
        >
          {isEditing ? 'Done' : 'Edit'}
        </button>
      </div>

      {/* Items Section */}
      <div className="flex-1 px-4 py-4 overflow-y-auto">
        {scheduledOrder.items.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center">
            <p className="text-gray-500">No items in this order</p>
          </div>
        ) : (
          <div className="space-y-3">
            {scheduledOrder.items.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl p-4 shadow-md">
                <div className="flex items-center gap-3">
                  {/* Item Image */}
                  <div className="w-20 h-20 bg-gray-100 rounded-xl flex items-center justify-center text-3xl overflow-hidden flex-shrink-0">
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
                  
                  {/* Quantity Controls or Display */}
                  <div className="flex items-center gap-2">
                    {isEditing ? (
                      <>
                        <button
                          onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                        >
                          <FiMinus className="w-4 h-4 text-gray-600" />
                        </button>
                        <span className="font-bold text-gray-800 w-6 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center hover:opacity-90 transition-opacity"
                        >
                          <FiPlus className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <div className="text-right">
                        <p className="font-bold text-gray-800">Qty: {item.quantity}</p>
                        <p className="text-sm text-primary font-bold">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    )}
                  </div>
                  
                  {/* Delete Button */}
                  {isEditing && (
                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      className="w-8 h-8 rounded-full bg-red-100 text-red-500 flex items-center justify-center ml-1 hover:bg-red-200 transition-colors flex-shrink-0"
                    >
                      <FiTrash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Order Summary */}
      <div className="px-4 pb-6">
        <div className="bg-white rounded-2xl p-4 shadow-md mb-4">
          <h3 className="font-bold text-gray-800 text-lg mb-4">Order Summary</h3>
          
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="text-gray-800 font-medium">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Delivery Fee</span>
              <span className="text-gray-800 font-medium">${deliveryFee.toFixed(2)}</span>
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
        </div>

        <div className="space-y-3">
          {!isEditing && (
            <CustomButton
              text="Place This Order Now"
              onClick={() => navigate('/checkout', { state: { scheduledOrder } })}
              fullWidth
              textBold
              paddingVert={16}
            />
          )}
          
          {isEditing && (
            <button
              onClick={handleDeleteOrder}
              className="w-full bg-red-100 text-red-600 py-4 rounded-xl font-bold text-lg hover:bg-red-200 transition-colors"
            >
              Delete Scheduled Order
            </button>
          )}
          
          <button
            onClick={() => navigate('/home')}
            className="w-full bg-gray-200 text-gray-800 py-4 rounded-xl font-bold text-lg hover:bg-gray-300 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default ScheduledOrderDetailScreen;
