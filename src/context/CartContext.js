import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};

const DATE_MAP = {
  28: { day: 'Wednesday', month: 'Jan' },
  29: { day: 'Thursday', month: 'Jan' },
  30: { day: 'Friday', month: 'Jan' },
  1:  { day: 'Sunday',   month: 'Feb' },
  3:  { day: 'Tuesday',  month: 'Feb' },
};

const getDateLabel = (date) => {
  const info = DATE_MAP[date] || { day: 'Day', month: 'Month' };
  return `${info.day}, ${date} ${info.month}`;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [cartRestaurantId, setCartRestaurantId] = useState(null);
  const [cartRestaurantName, setCartRestaurantName] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [scheduledDates, setScheduledDates] = useState([]);
  const [scheduledCarts, setScheduledCarts] = useState({});
  const [activeScheduledDate, setActiveScheduledDate] = useState(null);
  const [currentBuildingDate, setCurrentBuildingDate] = useState(null);
  // usedDates: set of dateKeys that have been scheduled (clicked "Schedule for X")
  const [usedDates, setUsedDates] = useState(new Set());

  // The date key the current cart items should be saved against:
  // - if user explicitly opened a specific day → activeScheduledDate
  // - else → currentBuildingDate (stable while adding items)
  const getEffectiveScheduledDate = () => {
    if (activeScheduledDate) return activeScheduledDate;
    return currentBuildingDate; // null when not actively building
  };

  // Returns true if cart has items from a different restaurant
  const hasConflict = (restaurantId) => {
    const effectiveDate = getEffectiveScheduledDate();
    if (effectiveDate) {
      const existing = scheduledCarts[effectiveDate];
      return existing?.items?.length > 0 && existing.restaurantId && existing.restaurantId !== restaurantId;
    }
    return cartItems.length > 0 && cartRestaurantId && cartRestaurantId !== restaurantId;
  };

  const addToCart = (item, restaurantInfo) => {
    const effectiveDate = getEffectiveScheduledDate();

    if (effectiveDate) {
      setScheduledCarts(prev => {
        const existing = prev[effectiveDate] || {
          items: [], restaurantId: null, restaurantName: null,
          dateLabel: getDateLabel(Number(effectiveDate))
        };
        const existingItem = existing.items.find(i => i.id === item.id && i.specialInstructions === item.specialInstructions);
        const updatedItems = existingItem
          ? existing.items.map(i => (i.id === item.id && i.specialInstructions === item.specialInstructions) ? { ...i, quantity: i.quantity + item.quantity } : i)
          : [...existing.items, { ...item, restaurant: restaurantInfo.name, restaurantId: restaurantInfo.id }];
        return {
          ...prev,
          [effectiveDate]: {
            ...existing,
            items: updatedItems,
            restaurantId: restaurantInfo.id,
            restaurantName: restaurantInfo.name,
          }
        };
      });
      setIsCartOpen(true);
      return;
    }

    // Normal cart
    setCartRestaurantId(restaurantInfo.id);
    setCartRestaurantName(restaurantInfo.name);
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id && i.specialInstructions === item.specialInstructions);
      if (existing) return prev.map(i => (i.id === item.id && i.specialInstructions === item.specialInstructions) ? { ...i, quantity: i.quantity + item.quantity } : i);
      return [...prev, { ...item, restaurant: restaurantInfo.name, restaurantId: restaurantInfo.id }];
    });
    setIsCartOpen(true);
  };

  // Replace entire cart with a new item from a different restaurant
  const replaceCart = (item, restaurantInfo) => {
    setCartRestaurantId(restaurantInfo.id);
    setCartRestaurantName(restaurantInfo.name);
    setCartItems([{ ...item, restaurant: restaurantInfo.name, restaurantId: restaurantInfo.id }]);
    setIsCartOpen(true);
  };

  const removeFromCart = (itemId) => {
    const effectiveDate = getEffectiveScheduledDate();
    if (effectiveDate) {
      setScheduledCarts(prev => {
        const existing = prev[effectiveDate];
        if (!existing) return prev;
        const updatedItems = existing.items
          .map(i => i.id === itemId ? { ...i, quantity: Math.max(0, i.quantity - 1) } : i)
          .filter(i => i.quantity > 0);
        return { ...prev, [effectiveDate]: { ...existing, items: updatedItems } };
      });
      return;
    }
    setCartItems(prev =>
      prev.map(i => i.id === itemId ? { ...i, quantity: Math.max(0, i.quantity - 1) } : i)
          .filter(i => i.quantity > 0)
    );
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) { removeFromCart(itemId); return; }
    const effectiveDate = getEffectiveScheduledDate();
    if (effectiveDate) {
      setScheduledCarts(prev => {
        const existing = prev[effectiveDate];
        if (!existing) return prev;
        return {
          ...prev,
          [effectiveDate]: {
            ...existing,
            items: existing.items.map(i => i.id === itemId ? { ...i, quantity: newQuantity } : i)
          }
        };
      });
      return;
    }
    setCartItems(prev => prev.map(i => i.id === itemId ? { ...i, quantity: newQuantity } : i));
  };

  const clearCart = () => {
    setCartItems([]);
    setCartRestaurantId(null);
    setCartRestaurantName(null);
  };

  const getActiveCartItems = () => {
    const effectiveDate = getEffectiveScheduledDate();
    if (effectiveDate) return scheduledCarts[effectiveDate]?.items || [];
    return cartItems;
  };

  const getCartTotal = () =>
    getActiveCartItems().reduce((t, i) => t + i.price * i.quantity, 0);

  const getCartItemCount = () =>
    getActiveCartItems().reduce((c, i) => c + i.quantity, 0);

  const getItemQuantity = (itemId) => {
    const item = getActiveCartItems().find(i => i.id === itemId);
    return item ? item.quantity : 0;
  };

  // Called from HomeScreen when user clicks a specific scheduled day card
  const openScheduledCart = (dateKey, dateLabel) => {
    setScheduledCarts(prev => ({
      ...prev,
      [dateKey]: prev[dateKey]
        ? { ...prev[dateKey], dateLabel: dateLabel || dateKey }
        : { items: [], restaurantId: null, restaurantName: null, dateLabel: dateLabel || dateKey }
    }));
    setActiveScheduledDate(dateKey);
    setIsCartOpen(true);
  };

  const closeScheduledCart = () => {
    const justUsed = activeScheduledDate || currentBuildingDate;
    const newUsedDates = new Set(usedDates);
    if (justUsed) newUsedDates.add(justUsed);
    setUsedDates(newUsedDates);
    // Next date = first scheduledDate not yet in usedDates
    const next = scheduledDates.find(d => !newUsedDates.has(String(d)));
    setCurrentBuildingDate(next !== undefined ? String(next) : null);
    setActiveScheduledDate(null);
    setIsCartOpen(false);
  };

  // Called from OneDayToWeekScreen confirm — stores the dates in context
  const setScheduledDatesInContext = (dates) => {
    setScheduledDates(dates);
    setUsedDates(new Set());
    setCurrentBuildingDate(dates.length > 0 ? String(dates[0]) : null);
  };

  // Label to show on the cart button
  const getScheduledButtonLabel = () => {
    const effectiveDate = activeScheduledDate || currentBuildingDate;
    if (!effectiveDate) return null;
    const cart = scheduledCarts[effectiveDate];
    return cart?.dateLabel || getDateLabel(Number(effectiveDate));
  };

  const allScheduledDatesFilled = () =>
    scheduledDates.length > 0 &&
    scheduledDates.every(d => scheduledCarts[String(d)]?.items?.length > 0);

  const value = {
    cartItems: getActiveCartItems(),
    cartRestaurantId,
    cartRestaurantName,
    addToCart,
    replaceCart,
    hasConflict,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartItemCount,
    getItemQuantity,
    isCartOpen,
    setIsCartOpen,
    scheduledDates,
    scheduledCarts,
    setScheduledCarts,
    activeScheduledDate,
    setActiveScheduledDate,
    currentBuildingDate,
    usedDates,
    openScheduledCart,
    closeScheduledCart,
    setScheduledDatesInContext,
    getScheduledButtonLabel,
    allScheduledDatesFilled,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
