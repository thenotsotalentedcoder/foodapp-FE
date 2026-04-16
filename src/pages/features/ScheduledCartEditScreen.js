import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiMinus, FiPlus, FiTrash2, FiStar } from 'react-icons/fi';
import { restaurantsAPI } from '../../api/restaurants';
import { useCart } from '../../context/CartContext';
import ItemDetailModal from '../../components/common/ItemDetailModal';

const DATE_MAP = {
  28: { day: 'Wednesday', month: 'Jan' }, 29: { day: 'Thursday', month: 'Jan' },
  30: { day: 'Friday', month: 'Jan' }, 1: { day: 'Sunday', month: 'Feb' }, 3: { day: 'Tuesday', month: 'Feb' },
};

const ScheduledCartEditScreen = () => {
  const { dateKey } = useParams();
  const navigate = useNavigate();
  const { scheduledCarts, setScheduledCarts, setActiveScheduledDate } = useCart();
  const [selectedItem, setSelectedItem] = useState(null);
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loadingMenu, setLoadingMenu] = useState(false);

  useEffect(() => { setActiveScheduledDate(dateKey); }, [dateKey, setActiveScheduledDate]);

  const cart = scheduledCarts[dateKey];
  const cartItems = cart?.items || [];
  const restaurantId = cart?.restaurantId || cartItems[0]?.restaurantId || null;

  useEffect(() => {
    if (!restaurantId) return;
    const fetchMenu = async () => {
      setLoadingMenu(true);
      try {
        const [restaurantData, menuData] = await Promise.all([
          restaurantsAPI.getById(restaurantId),
          restaurantsAPI.getMenu(restaurantId),
        ]);
        setRestaurant(restaurantData);
        setMenuItems(menuData);
      } catch (err) {
        console.error('Failed to fetch restaurant menu:', err);
      } finally {
        setLoadingMenu(false);
      }
    };
    fetchMenu();
  }, [restaurantId]);

  const dateInfo = DATE_MAP[Number(dateKey)] || { day: '', month: '' };
  const dateLabel = `${dateInfo.day}, ${dateKey} ${dateInfo.month}`;
  const subtotal = cartItems.reduce((t, i) => t + i.price * i.quantity, 0);

  const menuGroups = menuItems.reduce((acc, item) => {
    const cat = item.category || 'Menu';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
    return acc;
  }, {});

  const addItem = (item) => {
    setScheduledCarts(prev => {
      const existing = prev[dateKey] || { items: [], restaurantId: restaurant?.id, restaurantName: restaurant?.name, dateLabel };
      const found = existing.items.find(i => i.id === item.id);
      const updatedItems = found
        ? existing.items.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i)
        : [...existing.items, { ...item, quantity: 1, restaurant: restaurant?.name, restaurantId: restaurant?.id }];
      return { ...prev, [dateKey]: { ...existing, items: updatedItems, restaurantId: restaurant?.id, restaurantName: restaurant?.name } };
    });
  };

  const changeQty = (itemId, newQty) => {
    setScheduledCarts(prev => {
      const existing = prev[dateKey];
      if (!existing) return prev;
      const updatedItems = newQty <= 0 ? existing.items.filter(i => i.id !== itemId) : existing.items.map(i => i.id === itemId ? { ...i, quantity: newQty } : i);
      return { ...prev, [dateKey]: { ...existing, items: updatedItems } };
    });
  };

  const handleSaveChanges = () => { setActiveScheduledDate(null); navigate('/'); };
  const handleCheckout = () => navigate('/checkout');

  return (
    <div className="flex h-screen overflow-hidden">
      <div className="w-1/2 flex flex-col border-r border-gray-200 overflow-hidden">
        <div className="bg-white px-4 py-4 shadow-sm flex items-center border-b flex-shrink-0">
          <button onClick={handleSaveChanges} className="mr-3 hover:bg-gray-100 p-2 rounded-full"><FiArrowLeft className="w-5 h-5" /></button>
          {restaurant ? (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                {restaurant.imageUrl ? <img src={restaurant.imageUrl} alt={restaurant.name} className="w-full h-full object-cover" /> : <span className="text-xl">🍽️</span>}
              </div>
              <div>
                <h1 className="text-lg font-bold">{restaurant.name}</h1>
                <div className="flex items-center gap-1 text-sm text-gray-500"><FiStar className="w-3 h-3 text-yellow-500" /><span>{restaurant.rating}</span><span>· {restaurant.deliveryTime}</span></div>
              </div>
            </div>
          ) : <h1 className="text-lg font-bold text-gray-700">{dateLabel}</h1>}
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4">
          {loadingMenu ? (
            <div className="flex items-center justify-center h-full"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>
          ) : !restaurant ? (
            <div className="flex items-center justify-center h-full"><p className="text-gray-400 text-sm text-center">No restaurant linked yet.<br />Add items from a restaurant first.</p></div>
          ) : (
            Object.entries(menuGroups).map(([category, items]) => (
              <div key={category} className="mb-6">
                <h3 className="text-base font-bold mb-3 text-gray-800">{category}</h3>
                <div className="space-y-3">
                  {items.map((item) => {
                    const qty = cartItems.find(ci => ci.id === item.id)?.quantity || 0;
                    return (
                      <div key={item.id} className="bg-white border border-gray-200 rounded-xl p-3 flex items-center gap-3 hover:shadow-sm transition-shadow">
                        <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0 cursor-pointer" onClick={() => setSelectedItem(item)}>
                          {item.imageUrl ? <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" /> : <span className="text-2xl">🍽️</span>}
                        </div>
                        <div className="flex-1 min-w-0 cursor-pointer" onClick={() => setSelectedItem(item)}>
                          <p className="font-semibold text-sm text-gray-800">{item.name}</p>
                          <p className="text-xs text-gray-500 truncate">{item.description}</p>
                          <p className="text-primary font-bold text-sm mt-1">${item.price?.toFixed(2)}</p>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          {qty > 0 ? (
                            <>
                              <button onClick={() => changeQty(item.id, qty - 1)} className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300"><FiMinus className="w-3 h-3" /></button>
                              <span className="font-bold text-sm w-5 text-center">{qty}</span>
                              <button onClick={() => changeQty(item.id, qty + 1)} className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center hover:opacity-90"><FiPlus className="w-3 h-3" /></button>
                            </>
                          ) : (
                            <button onClick={() => addItem(item)} className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center hover:opacity-90"><FiPlus className="w-3 h-3" /></button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="w-1/2 flex flex-col overflow-hidden bg-gray-50">
        <div className="bg-white px-4 py-4 shadow-sm border-b flex-shrink-0">
          <h2 className="text-lg font-bold text-gray-800">{dateLabel}</h2>
          {restaurant && <p className="text-sm text-gray-500">{restaurant.name}</p>}
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {cartItems.length === 0 ? (
            <div className="flex items-center justify-center h-full"><p className="text-gray-400 text-sm text-center">No items yet.<br />Add from the menu on the left.</p></div>
          ) : (
            <div className="space-y-3">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-white rounded-xl p-3 shadow-sm flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">
                    {item.imageUrl || item.image ? <img src={item.imageUrl || item.image} alt={item.name} className="w-full h-full object-cover" onError={(e) => { e.target.style.display = 'none'; }} /> : <span className="text-lg">🍽️</span>}
                  </div>
                  <div className="flex-1 min-w-0"><p className="font-semibold text-sm text-gray-800">{item.name}</p><p className="text-primary font-bold text-sm">${(item.price * item.quantity).toFixed(2)}</p></div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button onClick={() => changeQty(item.id, item.quantity - 1)} className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300"><FiMinus className="w-3 h-3" /></button>
                    <span className="font-bold text-sm w-5 text-center">{item.quantity}</span>
                    <button onClick={() => changeQty(item.id, item.quantity + 1)} className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center hover:opacity-90"><FiPlus className="w-3 h-3" /></button>
                    <button onClick={() => changeQty(item.id, 0)} className="w-7 h-7 rounded-full bg-red-100 text-red-500 flex items-center justify-center hover:bg-red-200 ml-1"><FiTrash2 className="w-3 h-3" /></button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="bg-white border-t px-4 py-4 flex-shrink-0">
          {cartItems.length > 0 && (
            <div className="flex justify-between text-sm mb-4">
              <span className="text-gray-500">Subtotal ({cartItems.reduce((s, i) => s + i.quantity, 0)} items)</span>
              <span className="font-bold text-gray-800">${subtotal.toFixed(2)}</span>
            </div>
          )}
          <div className="flex gap-3">
            <button onClick={handleSaveChanges} className="flex-1 py-3 rounded-xl border-2 border-primary text-primary font-bold hover:bg-pink-50 transition-colors">Save Changes</button>
            <button onClick={handleCheckout} disabled={cartItems.length === 0}
              className={`flex-1 py-3 rounded-xl font-bold transition-colors ${cartItems.length > 0 ? 'bg-primary text-white hover:opacity-90' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>

      {selectedItem && restaurant && (
        <ItemDetailModal item={selectedItem} restaurant={restaurant} onClose={() => setSelectedItem(null)}
          onAddToCart={(itemData) => { addItem(itemData); setSelectedItem(null); }} />
      )}
    </div>
  );
};

export default ScheduledCartEditScreen;
