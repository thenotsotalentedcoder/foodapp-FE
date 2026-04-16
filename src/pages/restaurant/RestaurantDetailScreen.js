import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiStar, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { restaurantsAPI } from '../../api/restaurants';
import { offersAPI } from '../../api/offers';
import { dealsAPI } from '../../api/deals';
import DealCard from '../../components/cards/DealCard';
import HomeButton from '../../components/common/HomeButton';
import { SkeletonDetailPage } from '../../components/common/Skeleton';
import { useCart } from '../../context/CartContext';
import CartSidePanel from '../../components/cart/CartSidePanel';
import ItemDetailModal from '../../components/common/ItemDetailModal';

const RestaurantDetailScreen = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, replaceCart, hasConflict, cartRestaurantName, getCartItemCount, isCartOpen, setIsCartOpen } = useCart();
  const [selectedItem, setSelectedItem] = useState(null);
  const [showCouponModal, setShowCouponModal] = useState(false);
  const [conflictItem, setConflictItem] = useState(null);

  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [offers, setOffers] = useState([]);
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);

  const [currentOffer, setCurrentOffer] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [restaurantData, menuData, offersData, dealsData] = await Promise.all([
          restaurantsAPI.getById(id),
          restaurantsAPI.getMenu(id),
          offersAPI.getByRestaurant(id).catch(() => []),
          dealsAPI.getByRestaurant(id).catch(() => []),
        ]);
        setRestaurant(restaurantData);
        setMenuItems(menuData);
        setOffers(offersData);
        setDeals(dealsData);
      } catch (err) {
        console.error('Failed to fetch restaurant details:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) {
    return <SkeletonDetailPage />;
  }

  if (!restaurant) {
    return <div className="min-h-screen bg-white flex items-center justify-center text-gray-500">Restaurant not found</div>;
  }

  const handleAddToCart = (itemData) => {
    const restaurantInfo = { id: restaurant.id, name: restaurant.name };
    if (hasConflict(restaurant.id)) {
      setConflictItem({ itemData, restaurantInfo });
      return;
    }
    addToCart(itemData, restaurantInfo);
    if (!isCartOpen) setIsCartOpen(true);
  };

  const handleReplaceCart = () => {
    replaceCart(conflictItem.itemData, conflictItem.restaurantInfo);
    setConflictItem(null);
  };

  const menuGroups = menuItems.reduce((acc, item) => {
    const cat = item.category || 'Menu';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
    return acc;
  }, {});

  return (
    <>
      <CartSidePanel />
      <div className={`min-h-screen bg-white transition-all duration-300 ${isCartOpen ? 'md:w-1/2 md:mr-[50%]' : 'w-full'}`}>
        <div className="bg-white px-6 py-4 shadow-sm flex items-center justify-between border-b sticky top-0 z-10">
          <div className="flex items-center">
            <button onClick={() => navigate(-1)} className="mr-4 hover:bg-gray-100 p-2 rounded-full transition-colors"><FiArrowLeft className="w-6 h-6" /></button>
            <h1 className="text-xl font-semibold">{restaurant.name}</h1>
          </div>
          <HomeButton />
        </div>

        <div className="px-6 py-6 border-b">
          <div className="flex items-start gap-6">
            <div className="w-24 h-24 bg-gray-100 rounded-2xl flex items-center justify-center text-5xl flex-shrink-0 overflow-hidden">
              {restaurant.imageUrl ? (
                <img src={restaurant.imageUrl} alt={restaurant.name} className="w-full h-full object-cover" onError={(e) => { e.target.style.display = 'none'; }} />
              ) : (
                '🍽️'
              )}
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-1">{restaurant.name}</h2>
              <p className="text-gray-500 mb-3">{restaurant.cuisine}</p>
              <div className="flex items-center gap-5 text-sm mb-3">
                <div className="flex items-center gap-1">
                  <FiStar className="w-4 h-4 text-yellow-500" />
                  <span className="font-semibold">{restaurant.rating}/5</span>
                </div>
                <span className="text-gray-500">{restaurant.deliveryTime}</span>
                <span className="text-gray-500">Delivery ${restaurant.deliveryFee}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-6 border-b">
          <h3 className="text-xl font-bold mb-4">Available deals</h3>
          <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
            {offers.length > 0 ? (
              offers.map((offer, idx) => (
                <div 
                  key={offer.id || idx} 
                  className={`flex-shrink-0 w-64 rounded-xl p-4 cursor-pointer hover:shadow-md transition-shadow border ${
                    idx % 3 === 0 ? 'bg-gray-800 text-white' : 
                    idx % 3 === 1 ? 'bg-gray-50 border-gray-100' : 
                    'bg-pink-50 border-pink-100'
                  }`}
                  onClick={() => {
                    setCurrentOffer(offer);
                    setShowCouponModal(true);
                  }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className={idx % 3 === 0 ? 'text-primary' : 'text-primary'}>
                      {offer.discount > 0 ? '🎉' : '🎯'}
                    </span>
                    <span className="font-semibold">
                      {offer.title || (offer.discount > 0 ? `${offer.discount}% off` : 'Special Offer')}
                    </span>
                  </div>
                  <p className={`text-sm ${idx % 3 === 0 ? 'text-gray-300' : 'text-gray-600'}`}>
                    {offer.description || 'Enjoy this exclusive deal from our restaurant.'}
                  </p>
                </div>
              ))
            ) : (
              <>
                <div className="bg-gray-800 text-white rounded-xl p-4 w-64 flex-shrink-0">
                  <div className="flex items-center gap-2 mb-2"><span className="text-primary">🎯</span><span className="font-semibold">App-only deals</span></div>
                  <p className="text-sm text-gray-300">Download the app to unlock more discounts</p>
                </div>
                <div className="bg-gray-100 rounded-xl p-4 w-64 flex-shrink-0">
                  <div className="flex items-center gap-2 mb-2"><span className="bg-primary text-white px-2 py-0.5 rounded text-xs font-bold">PRO</span><span className="font-semibold">Free delivery</span></div>
                  <p className="text-sm text-gray-600">Min. order and special savings for pro members</p>
                </div>
                <div className="bg-pink-50 rounded-xl p-4 w-64 flex-shrink-0 cursor-pointer hover:shadow-md transition-shadow" onClick={() => setShowCouponModal(true)}>
                  <div className="flex items-center gap-2 mb-2"><span>🎉</span><span className="font-semibold">Join Membership</span></div>
                  <p className="text-sm text-gray-600">Get 10% off on your first order with us.</p>
                </div>
              </>
            )}
          </div>
        </div>

        {showCouponModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => setShowCouponModal(false)}>
            <div className="bg-white rounded-3xl p-8 max-w-md w-full mx-4" onClick={e => e.stopPropagation()}>
              <div className="text-center mb-6">
                <div className="text-6xl mb-4">🎉</div>
                <h2 className="text-3xl font-bold text-primary mb-2">
                  {currentOffer?.discount || 10}% OFF
                </h2>
                <p className="text-gray-500">
                  {currentOffer?.title || 'Special Discount'}
                </p>
                {currentOffer?.description && (
                  <p className="text-sm text-gray-400 mt-2 italic px-4">
                    "{currentOffer.description}"
                  </p>
                )}
              </div>
              <button onClick={() => setShowCouponModal(false)} className="w-full bg-primary text-white py-3 rounded-xl font-bold hover:opacity-90">Got it!</button>
            </div>
          </div>
        )}
        {deals.length > 0 && (
          <div className="px-6 py-6 border-b bg-gray-50/50">
            <h3 className="text-xl font-bold mb-4">Combos & Meal Deals</h3>
            <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
              {deals.map((deal) => (
                <DealCard 
                  key={deal.id} 
                  deal={deal} 
                  width="260px"
                  onClick={() => setSelectedItem(deal._raw)} 
                />
              ))}
            </div>
          </div>
        )}

        <div className="px-6 py-6 pb-24">
          {Object.entries(menuGroups).map(([category, groupItems]) => (
            <div key={category} className="mb-10">
              <h3 className="text-xl font-bold mb-4">{category}</h3>
              <div className="grid grid-cols-3 gap-6">
                {groupItems.map((item) => (
                  <div key={item.id} onClick={() => setSelectedItem(item)}
                    className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
                    <div className="w-full h-48 bg-gray-100 flex items-center justify-center text-6xl overflow-hidden">
                      {item.imageUrl ? (
                        <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" onError={(e) => { e.target.style.display = 'none'; }} />
                      ) : '🍽️'}
                    </div>
                    <div className="p-4">
                      <h4 className="font-bold text-lg mb-1">{item.name}</h4>
                      <p className="text-gray-500 text-sm mb-3 line-clamp-2">{item.description}</p>
                      <div className="flex items-center gap-2">
                        <p className="text-primary font-bold text-lg">${item.price?.toFixed(2)}</p>
                        {item.discount > 0 && <p className="text-gray-400 text-sm line-through">${item.originalPrice?.toFixed(2)}</p>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedItem && (
        <ItemDetailModal
          item={selectedItem}
          restaurant={restaurant}
          onClose={() => setSelectedItem(null)}
          onAddToCart={(itemData) => { handleAddToCart(itemData); setSelectedItem(null); }}
        />
      )}

      {/* Restaurant conflict modal */}
      <AnimatePresence>
        {conflictItem && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setConflictItem(null)}
          >
            <motion.div
              className="bg-white rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden"
              initial={{ scale: 0.92, y: 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, y: 24, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-4 border-b">
                <h2 className="font-bold text-gray-800 text-base">Start a new order?</h2>
                <button onClick={() => setConflictItem(null)} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200">
                  <FiX className="w-4 h-4" />
                </button>
              </div>
              <div className="px-5 py-4">
                <p className="text-gray-600 text-sm leading-relaxed">
                  Your cart already contains items from <span className="font-semibold text-gray-800">{cartRestaurantName}</span>. Would you like to clear your current cart and add items from <span className="font-semibold text-gray-800">{restaurant.name}</span> instead?
                </p>
              </div>
              <div className="px-5 pb-5 flex gap-3">
                <button
                  onClick={() => setConflictItem(null)}
                  className="flex-1 py-3 border-2 border-gray-200 rounded-xl font-semibold text-gray-600 hover:bg-gray-50 transition-colors text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={handleReplaceCart}
                  className="flex-1 py-3 bg-primary text-white rounded-xl font-semibold hover:opacity-90 transition-opacity text-sm"
                >
                  Replace Cart
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default RestaurantDetailScreen;
