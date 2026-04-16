import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiPlus, FiChevronDown, FiX, FiMinus } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useAddress } from '../../context/AddressContext';
import { ordersAPI } from '../../api/orders';
import { customerAPI } from '../../api/customer';
import { restaurantsAPI } from '../../api/restaurants';
import AddressModal from '../../components/common/LocationModal';
import AddressManagerModal from '../../components/common/AddressManagerModal';
import ItemDetailModal from '../../components/common/ItemDetailModal';
import HomeButton from '../../components/common/HomeButton';

const CheckoutScreen = () => {
  const navigate = useNavigate();
  const { cartItems, getCartTotal, clearCart, addToCart, activeScheduledDate, setActiveScheduledDate, scheduledCarts, setScheduledCarts } = useCart();
  const { isAuthenticated, customerId } = useAuth();
  const { selectedAddress, getDisplayAddress, addAddress } = useAddress();

  const [deliveryOption, setDeliveryOption] = useState('');
  const [note, setNote] = useState('');
  const [contactless, setContactless] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [showAddressManager, setShowAddressManager] = useState(false);
  const [isPlacing, setIsPlacing] = useState(false);
  const [error, setError] = useState('');
  const [profile, setProfile] = useState(null);

  const [showMenuPanel, setShowMenuPanel] = useState(false);
  const [menuPanelItems, setMenuPanelItems] = useState([]);
  const [menuPanelRestaurant, setMenuPanelRestaurant] = useState(null);
  const [menuPanelLoading, setMenuPanelLoading] = useState(false);
  const [selectedMenuItem, setSelectedMenuItem] = useState(null);

  const [cardData, setCardData] = useState({ name: '', number: '', expiry: '', cvv: '' });
  const [cardErrors, setCardErrors] = useState({});

  const savedAddress = getDisplayAddress() || '';
  const selectedAddressId = selectedAddress?._id || null;

  useEffect(() => {
    if (!isAuthenticated || !customerId) return;
    const fetchProfile = async () => {
      try {
        const data = await customerAPI.getProfile(customerId);
        setProfile(data);
      } catch (err) {
        console.error('Failed to fetch profile:', err);
      }
    };
    fetchProfile();
  }, [isAuthenticated, customerId]);

  const subtotal = getCartTotal();
  const deliveryFee = deliveryOption === 'priority' ? 5.99 : deliveryOption === 'standard' ? 2.99 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + deliveryFee + tax;

  const handleOpenMenuPanel = async () => {
    const restaurantId = cartItems[0]?.restaurantId;
    if (!restaurantId) return;
    setShowMenuPanel(true);
    setMenuPanelLoading(true);
    try {
      const [restaurant, menu] = await Promise.all([
        restaurantsAPI.getById(restaurantId),
        restaurantsAPI.getMenu(restaurantId),
      ]);
      setMenuPanelRestaurant(restaurant);
      setMenuPanelItems(menu);
    } catch (err) {
      console.error('Failed to load menu:', err);
    } finally {
      setMenuPanelLoading(false);
    }
  };

  const handleAddFromPanel = (itemData) => {
    addToCart(itemData, { id: menuPanelRestaurant.id, name: menuPanelRestaurant.name });
    setSelectedMenuItem(null);
  };

  const handleCardChange = (field, value) => {
    let formatted = value;
    if (field === 'name') formatted = value.replace(/[^a-zA-Z\s]/g, '');
    else if (field === 'number') formatted = value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
    else if (field === 'cvv') formatted = value.replace(/\D/g, '').slice(0, 4);
    else if (field === 'expiry') {
      const digits = value.replace(/\D/g, '').slice(0, 4);
      formatted = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
    }
    setCardData(prev => ({ ...prev, [field]: formatted }));
    setCardErrors(prev => ({ ...prev, [field]: '' }));
  };

  const validateCard = () => {
    const errs = {};
    if (!cardData.name.trim()) errs.name = 'Cardholder name is required';
    else if (!/^[a-zA-Z\s]+$/.test(cardData.name.trim())) errs.name = 'Full name must contain alphabets only';
    const digits = cardData.number.replace(/\s/g, '');
    if (digits.length !== 16) errs.number = 'Card number must be 16 digits';
    if (!/^\d{2}\/\d{2}$/.test(cardData.expiry)) errs.expiry = 'Enter expiry as MM/YY';
    if (cardData.cvv.length < 3) errs.cvv = 'CVV must be 3 or 4 digits';
    setCardErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePlaceOrder = async () => {
    if (!isAuthenticated) { navigate('/home'); return; }
    if (!deliveryOption) { setError('Please select a delivery method.'); return; }
    if (!contactless && !note.trim()) { setError('Please check contactless delivery or provide delivery instructions before proceeding.'); return; }
    if (!paymentMethod) { setError('Please select a payment method.'); return; }
    if (!savedAddress) { setError('Please add a delivery address.'); return; }
    if (paymentMethod === 'card' && !validateCard()) return;

    const restaurantIds = [...new Set(cartItems.map(i => i.restaurantId).filter(Boolean))];
    if (restaurantIds.length > 1) { setError('Orders can only be placed from one restaurant at a time.'); return; }

    setIsPlacing(true);
    setError('');
    try {
      const restaurantId = cartItems[0]?.restaurantId;
      const orderItems = cartItems.map(item => ({ menuItem: item.id, quantity: item.quantity }));
      const paymentMethodValue = paymentMethod === 'cash' ? 'COD' : 'Card';

      if (activeScheduledDate) {
        await ordersAPI.placeOrder({ customer: customerId, restaurant: restaurantId, items: orderItems, paymentMethod: paymentMethodValue, addressId: selectedAddressId, scheduledDate: new Date().toISOString(), scheduledTime: '12:00' });
        setScheduledCarts(prev => ({ ...prev, [activeScheduledDate]: { ...prev[activeScheduledDate], items: [] } }));
        setActiveScheduledDate(null);
      } else {
        const res = await ordersAPI.placeOrder({ customer: customerId, restaurant: restaurantId, items: orderItems, paymentMethod: paymentMethodValue, addressId: selectedAddressId });
        if (res.data?.requiresPayment && res.data?.clientSecret) alert('Card payment would be processed via Stripe. Order created.');
        clearCart();
      }
      navigate('/my-orders');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setIsPlacing(false);
    }
  };

  const inputCls = (err) => `w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-shadow text-sm ${err ? 'border-red-400 bg-red-50' : 'border-gray-300'}`;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white px-6 py-4 shadow-sm flex items-center justify-between border-b sticky top-0 z-10">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="mr-4 hover:bg-gray-100 p-2 rounded-full"><FiArrowLeft className="w-6 h-6" /></button>
          <h1 className="text-2xl font-bold">Review and place your order</h1>
        </div>
        <HomeButton />
      </div>

      <div className="max-w-5xl mx-auto flex">
        <div className="flex-1 p-6 space-y-6">
          {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">{error}</div>}

          <div className="bg-white rounded-2xl p-6">
            <h3 className="text-xl font-bold mb-4">Delivery address</h3>
            <div className="space-y-4">
              <textarea placeholder="Note to rider - e.g. building, landmark" value={note} onChange={(e) => setNote(e.target.value)} rows="3"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={contactless} onChange={(e) => setContactless(e.target.checked)} className="w-5 h-5" />
                <span className="font-semibold">Contactless delivery</span>
              </label>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6">
            <h3 className="text-xl font-bold mb-4">Delivery options</h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer hover:border-primary">
                <div className="flex items-center gap-3">
                  <input type="radio" name="delivery" value="standard" checked={deliveryOption === 'standard'} onChange={(e) => setDeliveryOption(e.target.value)} className="w-5 h-5" />
                  <div><p className="font-bold">Standard</p><p className="text-sm text-gray-600">20 – 35 mins · $2.99</p></div>
                </div>
              </label>
              <label className="flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer hover:border-primary">
                <div className="flex items-center gap-3">
                  <input type="radio" name="delivery" value="priority" checked={deliveryOption === 'priority'} onChange={(e) => setDeliveryOption(e.target.value)} className="w-5 h-5" />
                  <div><p className="font-bold">Priority</p><p className="text-sm text-gray-600">15 – 30 mins · $5.99</p></div>
                </div>
                <span className="text-sm font-semibold">+ $3.00</span>
              </label>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">Personal details</h3>
              <button onClick={() => navigate('/edit-profile')} className="text-primary font-semibold hover:underline">Edit</button>
            </div>
            <div className="space-y-1 text-gray-700">
              <p className="font-semibold">{profile ? `${profile.firstName} ${profile.lastName}` : 'Guest'}</p>
              <p>{profile?.email || ''}</p>
              <p>{profile?.phone || ''}</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6">
            <h3 className="text-xl font-bold mb-4">Payment</h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer hover:border-primary">
                <input type="radio" name="payment" value="cash" checked={paymentMethod === 'cash'} onChange={() => setPaymentMethod('cash')} className="w-5 h-5" />
                <span className="font-semibold">Cash on Delivery</span>
              </label>
              <div>
                <label className="flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer hover:border-primary" onClick={() => setPaymentMethod('card')}>
                  <div className="flex items-center gap-3">
                    <input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="w-5 h-5" />
                    <span className="font-semibold">Credit / Debit Card</span>
                  </div>
                  <motion.div animate={{ rotate: paymentMethod === 'card' ? 180 : 0 }} transition={{ duration: 0.2 }}>
                    <FiChevronDown className="w-5 h-5 text-gray-400" />
                  </motion.div>
                </label>
                <AnimatePresence>
                  {paymentMethod === 'card' && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: 'easeInOut' }} className="overflow-hidden">
                      <div className="border-2 border-t-0 border-primary rounded-b-xl p-4 space-y-3 bg-pink-50">
                        <div>
                          <input type="text" placeholder="Cardholder Name" value={cardData.name} onChange={(e) => handleCardChange('name', e.target.value)} className={inputCls(cardErrors.name)} />
                          {cardErrors.name && <p className="text-red-500 text-xs mt-1">{cardErrors.name}</p>}
                        </div>
                        <div>
                          <input type="text" placeholder="Card Number (16 digits)" value={cardData.number} onChange={(e) => handleCardChange('number', e.target.value)} inputMode="numeric" maxLength={19} className={inputCls(cardErrors.number)} />
                          {cardErrors.number && <p className="text-red-500 text-xs mt-1">{cardErrors.number}</p>}
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <input type="text" placeholder="MM/YY" value={cardData.expiry} onChange={(e) => handleCardChange('expiry', e.target.value)} inputMode="numeric" maxLength={5} className={inputCls(cardErrors.expiry)} />
                            {cardErrors.expiry && <p className="text-red-500 text-xs mt-1">{cardErrors.expiry}</p>}
                          </div>
                          <div>
                            <input type="password" placeholder="CVV" value={cardData.cvv} onChange={(e) => handleCardChange('cvv', e.target.value)} inputMode="numeric" maxLength={4} className={inputCls(cardErrors.cvv)} />
                            {cardErrors.cvv && <p className="text-red-500 text-xs mt-1">{cardErrors.cvv}</p>}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Order summary sidebar */}
        <div className="w-96 p-6">
          <div className="bg-white rounded-2xl p-6 sticky top-24">
            <h3 className="text-xl font-bold mb-4">Your order</h3>
            <div className="space-y-3 mb-6">
              {cartItems.map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between">
                    <p className="font-semibold flex-1">{item.quantity} x {item.name}</p>
                    <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                  {item.specialInstructions && <p className="text-xs text-primary italic mt-0.5">Note: {item.specialInstructions}</p>}
                </div>
              ))}
            </div>
            <button onClick={handleOpenMenuPanel} className="flex items-center gap-2 text-primary font-semibold mb-6 hover:underline">
              <FiPlus className="w-5 h-5" />Add more items
            </button>
            <div className="space-y-3 text-sm border-t pt-4">
              <div className="mb-3">
                <button onClick={() => setShowAddressManager(true)}
                  className="w-full border border-primary text-primary px-3 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 hover:bg-pink-50">
                  <FiPlus className="w-4 h-4" />{savedAddress || 'Add Address'}
                </button>
              </div>
              <div className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Delivery</span><span>${deliveryFee.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
            </div>
            <div className="border-t mt-4 pt-4">
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold">Total</span>
                <span className="text-3xl font-bold text-primary">${total.toFixed(2)}</span>
              </div>
            </div>
            <button onClick={handlePlaceOrder} disabled={cartItems.length === 0 || isPlacing}
              className={`w-full py-4 rounded-xl font-bold text-lg mt-6 ${cartItems.length > 0 && !isPlacing ? 'bg-primary text-white hover:opacity-90' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}>
              {isPlacing ? 'Placing Order...' : 'Place order'}
            </button>
          </div>
        </div>
      </div>

      <AddressManagerModal isOpen={showAddressManager} onClose={() => setShowAddressManager(false)} />

      {/* Split-screen Add More Items panel */}
      <AnimatePresence>
        {showMenuPanel && (
          <>
            <motion.div className="fixed inset-0 bg-black/40 z-40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowMenuPanel(false)} />
            <motion.div className="fixed inset-0 z-50 flex" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <motion.div className="w-1/2 bg-white flex flex-col h-full shadow-2xl overflow-hidden" initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', stiffness: 300, damping: 30 }}>
                <div className="flex items-center justify-between px-5 py-4 border-b bg-white">
                  <div>
                    <h2 className="text-lg font-bold">{menuPanelRestaurant?.name || 'Menu'}</h2>
                    <p className="text-xs text-gray-500">Add more items to your order</p>
                  </div>
                  <button onClick={() => setShowMenuPanel(false)} className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200">
                    <FiX className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto px-4 py-4">
                  {menuPanelLoading ? (
                    <div className="flex items-center justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary" /></div>
                  ) : (() => {
                    const groups = menuPanelItems.reduce((acc, item) => {
                      const cat = item.category || 'Menu';
                      if (!acc[cat]) acc[cat] = [];
                      acc[cat].push(item);
                      return acc;
                    }, {});
                    return Object.entries(groups).map(([cat, items]) => (
                      <div key={cat} className="mb-6">
                        <h3 className="font-bold text-gray-700 mb-3 text-sm uppercase tracking-wide">{cat}</h3>
                        <div className="space-y-3">
                          {items.map(item => (
                            <div key={item.id} onClick={() => setSelectedMenuItem(item)} className="flex items-center gap-3 p-3 border border-gray-100 rounded-xl hover:shadow-sm cursor-pointer hover:border-primary transition-all">
                              <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                                {item.imageUrl ? <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" onError={e => { e.target.style.display = 'none'; }} /> : <span className="w-full h-full flex items-center justify-center text-2xl">🍽️</span>}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-semibold text-sm truncate">{item.name}</p>
                                <p className="text-xs text-gray-500 line-clamp-1">{item.description}</p>
                                <p className="text-primary font-bold text-sm mt-1">${item.price?.toFixed(2)}</p>
                              </div>
                              <button className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0"><FiPlus className="w-4 h-4" /></button>
                            </div>
                          ))}
                        </div>
                      </div>
                    ));
                  })()}
                </div>
              </motion.div>

              <motion.div className="w-1/2 bg-gray-50 flex flex-col h-full overflow-hidden" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 300, damping: 30 }}>
                <div className="px-5 py-4 border-b bg-white">
                  <h2 className="text-lg font-bold">Your Order</h2>
                  <p className="text-xs text-gray-500">{cartItems.length} item{cartItems.length !== 1 ? 's' : ''}</p>
                </div>
                <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
                  {cartItems.map((item, idx) => (
                    <div key={idx} className="bg-white rounded-xl p-3 shadow-sm">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                          {item.imageUrl ? <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" /> : <span className="w-full h-full flex items-center justify-center text-xl">🍽️</span>}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm truncate">{item.name}</p>
                          {item.specialInstructions && <p className="text-xs text-primary italic">{item.specialInstructions}</p>}
                          <p className="text-primary font-bold text-sm">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                        <span className="text-sm font-bold text-gray-600">×{item.quantity}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-4 bg-white border-t space-y-2">
                  <div className="flex justify-between text-sm text-gray-600"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                  <div className="flex justify-between text-sm text-gray-600"><span>Delivery</span><span>${deliveryFee.toFixed(2)}</span></div>
                  <div className="flex justify-between text-sm text-gray-600"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
                  <div className="flex justify-between font-bold text-base pt-2 border-t"><span>Total</span><span className="text-primary">${total.toFixed(2)}</span></div>
                  <button onClick={() => { setShowMenuPanel(false); handlePlaceOrder(); }} disabled={cartItems.length === 0 || isPlacing}
                    className={`w-full py-3 rounded-xl font-bold mt-2 ${cartItems.length > 0 && !isPlacing ? 'bg-primary text-white hover:opacity-90' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}>
                    {isPlacing ? 'Placing...' : 'Place Order'}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {selectedMenuItem && (
        <ItemDetailModal item={selectedMenuItem} restaurant={menuPanelRestaurant} onClose={() => setSelectedMenuItem(null)} onAddToCart={handleAddFromPanel} />
      )}
    </div>
  );
};

export default CheckoutScreen;
