import React, { useState } from 'react';
import { FiX, FiEdit2, FiTrash2, FiMinus, FiPlus, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import CustomButton from './CustomButton';

const ScheduledOrdersModal = ({ isOpen, onClose }) => {
  const { addToast } = useToast();
  const { 
    getUpcomingScheduledOrders, 
    formatDateForDisplay, 
    removeScheduledOrder,
    updateScheduledOrderItems
  } = useCart();
  
  const scheduledOrders = getUpcomingScheduledOrders();
  const [expandedDate, setExpandedDate] = useState(null);
  const [editingDate, setEditingDate] = useState(null);

  if (!isOpen) return null;

  const handleDeleteOrder = (dateStr) => {
    if (window.confirm('Are you sure you want to delete this scheduled order?')) {
      removeScheduledOrder(dateStr);
      addToast('Scheduled order deleted', 'success');
    }
  };

  const handleEditItem = (dateStr, itemId, newQuantity) => {
    const order = scheduledOrders.find(o => o.dateStr === dateStr);
    if (order) {
      const updatedItems = newQuantity <= 0
        ? order.items.filter(item => item.id !== itemId)
        : order.items.map(item =>
            item.id === itemId 
              ? { ...item, quantity: newQuantity }
              : item
          );
      
      if (updatedItems.length === 0) {
        handleDeleteOrder(dateStr);
      } else {
        updateScheduledOrderItems(dateStr, updatedItems);
      }
    }
  };

  const toggleExpanded = (dateStr) => {
    setExpandedDate(expandedDate === dateStr ? null : dateStr);
    setEditingDate(null);
  };

  const toggleEditing = (dateStr) => {
    setEditingDate(editingDate === dateStr ? null : dateStr);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end">
      <div className="bg-white w-full rounded-t-3xl shadow-2xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between border-b bg-white">
          <h2 className="text-2xl font-bold text-gray-800">Scheduled Orders</h2>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <FiX className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {scheduledOrders.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-gray-500">
              <div className="text-5xl mb-4">📅</div>
              <p className="text-lg font-semibold">No scheduled orders yet</p>
              <p className="text-sm mt-2">Select dates to schedule your orders</p>
            </div>
          ) : (
            <div className="space-y-3">
              {scheduledOrders.map((order) => (
                <div 
                  key={order.dateStr}
                  className="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden"
                >
                  {/* Header - Date Info */}
                  <div 
                    onClick={() => toggleExpanded(order.dateStr)}
                    className="p-4 flex items-center justify-between cursor-pointer hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="bg-primary text-white rounded-xl p-3 text-center min-w-fit">
                        <div className="text-xs font-semibold">{order.formattedDate.month}</div>
                        <div className="text-2xl font-bold">{order.formattedDate.date}</div>
                        <div className="text-xs font-semibold">{order.formattedDate.day}</div>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800">
                          {order.formattedDate.day}, {order.formattedDate.month} {order.formattedDate.date}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {order.items.length} {order.items.length === 1 ? 'item' : 'items'} • ${order.total.toFixed(2)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleEditing(order.dateStr);
                        }}
                        className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center hover:bg-blue-200 transition-colors"
                      >
                        <FiEdit2 className="w-5 h-5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteOrder(order.dateStr);
                        }}
                        className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center hover:bg-red-200 transition-colors"
                      >
                        <FiTrash2 className="w-5 h-5" />
                      </button>
                      {expandedDate === order.dateStr ? (
                        <FiChevronUp className="w-6 h-6 text-gray-400" />
                      ) : (
                        <FiChevronDown className="w-6 h-6 text-gray-400" />
                      )}
                    </div>
                  </div>

                  {/* Expanded Items */}
                  {expandedDate === order.dateStr && (
                    <div className="border-t border-gray-200 p-4 bg-white space-y-3">
                      {order.items.map((item) => (
                        <div key={item.id} className="bg-gray-50 rounded-xl p-3 flex items-center gap-3">
                          <div className="w-14 h-14 bg-gray-200 rounded-lg flex items-center justify-center text-xl flex-shrink-0 overflow-hidden">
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
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-gray-800 text-sm">{item.name}</h4>
                            <p className="text-xs text-gray-500">{item.restaurant}</p>
                            <p className="font-bold text-primary text-sm">
                              ${(item.price * item.quantity).toFixed(2)}
                            </p>
                          </div>
                          
                          {editingDate === order.dateStr ? (
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => handleEditItem(order.dateStr, item.id, item.quantity - 1)}
                                className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
                              >
                                <FiMinus className="w-3 h-3 text-gray-600" />
                              </button>
                              <span className="font-bold text-gray-800 w-6 text-center text-sm">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => handleEditItem(order.dateStr, item.id, item.quantity + 1)}
                                className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center hover:opacity-90 transition-opacity"
                              >
                                <FiPlus className="w-3 h-3" />
                              </button>
                            </div>
                          ) : (
                            <div className="text-right">
                              <p className="text-sm font-bold text-gray-800">Qty: {item.quantity}</p>
                            </div>
                          )}
                        </div>
                      ))}

                      {editingDate === order.dateStr && (
                        <button
                          onClick={() => setEditingDate(null)}
                          className="w-full mt-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold text-sm hover:bg-gray-300 transition-colors"
                        >
                          Done Editing
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t bg-white">
          <CustomButton
            text="Close"
            onClick={onClose}
            fullWidth
            textBold
            paddingVert={14}
          />
        </div>
      </div>
    </div>
  );
};

export default ScheduledOrdersModal;
