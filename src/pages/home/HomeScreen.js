import React, { useState, useEffect, useRef } from 'react';
import { FiSearch, FiChevronRight, FiChevronDown, FiX } from 'react-icons/fi';
import { useNavigate, useLocation } from 'react-router-dom';
import BottomNavigation from '../../components/common/BottomNavigation';
import LocationModal from '../../components/common/LocationModal';
import CartSidePanel from '../../components/cart/CartSidePanel';
import Icon from '../../components/common/Icon';
import FeatureCard from '../../components/cards/FeatureCard';
import RestaurantCard from '../../components/cards/RestaurantCard';
import OfferCard from '../../components/cards/OfferCard';
import { restaurantsAPI } from '../../api/restaurants';
import { cuisinesAPI } from '../../api/cuisines';
import { SkeletonCuisineChip, SkeletonGrid } from '../../components/common/Skeleton';
import { ScrollReveal, StaggerContainer, StaggerItem } from '../../components/common/MotionWrappers';
import { useLocation as useLocationContext } from '../../context/LocationContext';
import { useCart } from '../../context/CartContext';
import { offersAPI } from '../../api/offers';
import { dealsAPI } from '../../api/deals';
import DealCard from '../../components/cards/DealCard';

const HomeScreen = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const { userAddress, userCity, showLocationModal, setShowLocationModal, updateLocation, savedForm } = useLocationContext();
  const [openCuisineDropdown, setOpenCuisineDropdown] = useState(null);
  const [cuisines, setCuisines] = useState([]);
  const [cuisineRestaurants, setCuisineRestaurants] = useState([]);
  const [cuisineLoading, setCuisineLoading] = useState(false);
  const { scheduledCarts, scheduledDates, setScheduledDatesInContext } = useCart();

  const [restaurants, setRestaurants] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [activeOffers, setActiveOffers] = useState([]);
  const [activeDeals, setActiveDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [offersLoading, setOffersLoading] = useState(true);
  const [dealsLoading, setDealsLoading] = useState(true);

  const locationState = location.state?.scheduledDates;
  useEffect(() => {
    if (locationState && locationState.length > 0) {
      setScheduledDatesInContext(locationState);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [allRestaurants, topRatedData, allCuisines, activeOffersData, activeDealsData] = await Promise.all([
          restaurantsAPI.getAll(),
          restaurantsAPI.getTopRated().catch(() => []),
          cuisinesAPI.getAll().catch(() => []),
          offersAPI.getActive().catch(() => []),
          dealsAPI.getActive().catch(() => []),
        ]);
        setRestaurants(allRestaurants);
        setTopRated(topRatedData.length > 0 ? topRatedData : allRestaurants.filter(r => r.rating >= 4.3));
        setActiveOffers(activeOffersData);
        setActiveDeals(activeDealsData);
        // Build cuisine list: prefer API cuisines (have IDs), fall back to names from restaurants
        if (allCuisines.length > 0) {
          setCuisines(allCuisines);
        } else {
          const names = [...new Set(allRestaurants.map(r => r.cuisine).filter(Boolean))].sort();
          setCuisines(names.map(name => ({ id: null, name })));
        }
      } catch (err) {
        console.error('Failed to fetch data:', err);
      } finally {
        setLoading(false);
        setOffersLoading(false);
        setDealsLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredRestaurants = restaurants.filter(restaurant =>
    restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getDateInfo = (date) => {
    const dateMap = {
      28: { day: 'Wednesday', month: 'Jan' }, 29: { day: 'Thursday', month: 'Jan' },
      30: { day: 'Friday', month: 'Jan' }, 1: { day: 'Sunday', month: 'Feb' }, 3: { day: 'Tuesday', month: 'Feb' }
    };
    return dateMap[date] || { day: 'Day', month: 'Month' };
  };

  const cuisineScrollRef = useRef(null);

  useEffect(() => {
    const el = cuisineScrollRef.current;
    if (!el) return;
    let isDown = false, startX, scrollLeft;
    const onMouseDown = (e) => { isDown = true; startX = e.pageX - el.offsetLeft; scrollLeft = el.scrollLeft; el.style.cursor = 'grabbing'; };
    const onMouseUp = () => { isDown = false; el.style.cursor = 'grab'; };
    const onMouseMove = (e) => { if (!isDown) return; e.preventDefault(); el.scrollLeft = scrollLeft - (e.pageX - el.offsetLeft - startX); };
    el.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    el.addEventListener('mousemove', onMouseMove);
    el.style.cursor = 'grab';
    return () => { el.removeEventListener('mousedown', onMouseDown); window.removeEventListener('mouseup', onMouseUp); el.removeEventListener('mousemove', onMouseMove); };
  }, []);

  const removeScheduledDate = (date) => setScheduledDatesInContext(scheduledDates.filter(d => d !== date));

  const handleScheduledDayClick = (date) => navigate(`/scheduled-cart/${date}`);

  const handleCuisineClick = async (cuisine) => {
    const key = cuisine.id || cuisine.name;
    if (openCuisineDropdown === key) {
      setOpenCuisineDropdown(null);
      return;
    }
    setOpenCuisineDropdown(key);
    setCuisineRestaurants([]);
    setCuisineLoading(true);
    try {
      let results = [];
      if (cuisine.id) {
        results = await cuisinesAPI.getRestaurantsByCuisine(cuisine.id);
      }
      // Fall back to local filter if API returned nothing or no ID
      if (results.length === 0) {
        results = restaurants.filter(r => r.cuisine.toLowerCase().includes(cuisine.name.toLowerCase()));
      }
      setCuisineRestaurants(results);
    } catch (e) {
      console.error('Failed to fetch cuisine restaurants:', e);
      setCuisineRestaurants(restaurants.filter(r => r.cuisine.toLowerCase().includes(cuisine.name.toLowerCase())));
    } finally {
      setCuisineLoading(false);
    }
  };

  const features = [
    { icon: 'countries', title: 'Country', subtitle: 'Explore cuisines', path: '/countries' },
    { icon: 'one-day-to-week', title: '1 day to week', subtitle: 'Quick delivery', path: '/one-day-to-week' },
    { icon: 'dollar-food', title: 'Dollar Food', subtitle: 'Budget friendly', path: '/dollar-food' },
    { icon: 'offers', title: 'Most Tasty', subtitle: 'Top rated', path: '/most-tasty' },
  ];



  return (
    <>
      <CartSidePanel />
      <div className="min-h-screen bg-grey flex flex-col">
        <div className="bg-primary relative">
          <div className="px-4 pt-4 pb-3">
            <div className="flex items-center text-white cursor-pointer" onClick={() => setShowLocationModal(true)}>
              <Icon name="location" size={24} color="white" className="mr-3 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm truncate">{userAddress || 'Set your delivery address'}</p>
                <p className="text-xs opacity-90">{userCity || 'Select city'}</p>
              </div>
            </div>
          </div>
          <div className="px-4 pb-4">
            <div className="relative">
              <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input type="text" placeholder="Search restaurant, menu, or deal" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-white text-gray-700 placeholder-gray-400 text-sm" />
            </div>
          </div>
          <div className="px-4 pb-6">
            <div className="flex items-center justify-between gap-3">
              <div className="text-white flex-1 pr-2">
                <h1 className="text-5xl font-black leading-tight">Welcome</h1>
                <h2 className="text-5xl font-black leading-tight">to TASTE!</h2>
                <p className="text-2xl font-bold mt-2" style={{ color: '#BF326F' }}>ذوق goût 品尝 nếm</p>
              </div>
              <div className="flex-shrink-0">
                <img src={`${process.env.PUBLIC_URL}/assets/images/taste-app-home-logo.png`} alt="TASTE Logo" className="w-32 h-32 object-contain" onError={(e) => { e.target.style.display = 'none'; }} />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-t-[30px] -mt-4 flex-1 overflow-hidden relative z-10">
          <div className="px-4 pt-6 pb-24 overflow-y-auto">
            {scheduledDates.length > 0 && (
              <div className="bg-white rounded-2xl p-4 mb-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center mr-3"><Icon name="one-day-to-week" size={16} color="white" /></div>
                    <h3 className="font-semibold text-sm">Scheduled Orders</h3>
                  </div>
                </div>
                <div className="space-y-2">
                  {scheduledDates.map((date) => {
                    const info = getDateInfo(date);
                    const key = String(date);
                    const cart = scheduledCarts[key];
                    return (
                      <div key={date} className="flex items-center gap-2">
                        <button onClick={() => handleScheduledDayClick(date)} className="flex-1 flex items-center justify-between px-4 py-3 bg-pink-50 rounded-xl hover:bg-pink-100 transition-colors">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl font-bold text-primary">{date}</span>
                            <div className="text-left">
                              <p className="font-semibold text-sm text-gray-800">{info.day}, {info.month} {date}</p>
                              {cart?.restaurantName && <p className="text-xs text-gray-500">{cart.restaurantName}</p>}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {cart?.items?.length > 0 && <span className="bg-primary text-white text-xs px-2 py-1 rounded-full">{cart.items.reduce((s, i) => s + i.quantity, 0)} items</span>}
                            <FiChevronRight className="w-4 h-4 text-gray-400" />
                          </div>
                        </button>
                        <button onClick={() => removeScheduledDate(date)}
                          className="w-8 h-8 rounded-full bg-red-100 text-red-500 flex items-center justify-center hover:bg-red-200 transition-colors flex-shrink-0">
                          <FiX className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <StaggerContainer className="grid grid-cols-4 gap-3 mb-6">
              {features.map((feature, index) => (
                <StaggerItem key={index}>
                  <FeatureCard icon={feature.icon} title={feature.title} subtitle={feature.subtitle} onClick={() => navigate(feature.path)} />
                </StaggerItem>
              ))}
            </StaggerContainer>

            <div className="mb-6">
              <h2 className="text-lg font-bold text-dark mb-3">Browse by Cuisine</h2>
              {loading ? (
                <div className="flex gap-3 pb-2">{[1,2,3].map(i => <SkeletonCuisineChip key={i} />)}</div>
              ) : (
                <div ref={cuisineScrollRef} className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 select-none">
                  {cuisines.map((cuisine, index) => {
                    const key = cuisine.id || cuisine.name;
                    const isOpen = openCuisineDropdown === key;
                    return (
                      <div key={index} className="flex-shrink-0">
                        <button onClick={() => handleCuisineClick(cuisine)}
                          className="px-4 py-2 bg-white rounded-full shadow-sm border border-gray-200 hover:border-primary transition-colors whitespace-nowrap flex items-center gap-1.5">
                          <span className="font-semibold text-gray-700">{cuisine.name}</span>
                          <FiChevronRight className={`w-3.5 h-3.5 text-gray-500 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
              {openCuisineDropdown && (
                <div className="mt-4 bg-white rounded-xl shadow-sm border border-gray-200 p-4 animate-fadeInUp">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-gray-800">{cuisines.find(c => (c.id || c.name) === openCuisineDropdown)?.name} Restaurants</h3>
                    <button onClick={() => setOpenCuisineDropdown(null)} className="text-gray-500 hover:text-gray-700"><FiChevronDown className="w-5 h-5 rotate-180" /></button>
                  </div>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {cuisineLoading ? (
                      <div className="px-4 py-3 text-gray-500 text-sm text-center">Loading...</div>
                    ) : cuisineRestaurants.length > 0 ? (
                      cuisineRestaurants.map((r) => (
                        <button key={r.id} onClick={() => { setOpenCuisineDropdown(null); navigate(`/restaurant/${r.id}`); }}
                          className="w-full px-4 py-3 text-left hover:bg-gray-50 rounded-lg transition-colors border border-gray-100">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0 flex items-center justify-center">
                              {r.imageUrl
                                ? <img src={r.imageUrl} alt={r.name} className="w-full h-full object-cover" onError={e => { e.target.style.display = 'none'; }} />
                                : <span className="text-2xl">🍽️</span>}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-gray-800 truncate">{r.name}</p>
                              <p className="text-xs text-gray-500">{r.deliveryTime}</p>
                            </div>
                            <span className="text-primary font-bold ml-2">⭐ {r.rating}</span>
                          </div>
                        </button>
                      ))
                    ) : (
                      <div className="px-4 py-3 text-gray-500 text-sm text-center">No restaurants available</div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <ScrollReveal>
              <section className="mb-8">
                <h2 className="text-xl font-bold text-dark mb-4">Limited-Time Offers and Discount</h2>
                <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
                  {offersLoading ? (
                    [1, 2, 3].map((i) => (
                      <div key={i} className="flex-shrink-0 w-[220px] h-[180px] bg-gray-100 rounded-2xl animate-pulse" />
                    ))
                  ) : activeOffers.length > 0 ? (
                    activeOffers.map((offer) => (
                      <OfferCard 
                        key={offer.id} 
                        imageUrl={offer.imageUrl} 
                        title={offer.title}
                        discount={offer.discount}
                        onClick={() => offer.restaurantId && navigate(`/restaurant/${offer.restaurantId}`)} 
                      />
                    ))
                  ) : (
                    <div className="w-full py-8 text-center bg-gray-50 rounded-2xl text-gray-400 font-medium">
                      No active offers available right now
                    </div>
                  )}
                </div>
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <section className="mb-8">
                <h2 className="text-lg font-bold text-dark mb-4">Deals of the Day</h2>
                {dealsLoading ? (
                  <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="flex-shrink-0 w-[280px] h-[240px] bg-gray-100 rounded-2xl animate-pulse" />
                    ))}
                  </div>
                ) : activeDeals.length > 0 ? (
                  <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
                    {activeDeals.map((deal) => (
                      <DealCard 
                        key={deal.id} 
                        deal={deal} 
                        onClick={() => deal.restaurantId && navigate(`/restaurant/${deal.restaurantId}`)} 
                      />
                    ))}
                  </div>
                ) : (
                  <div className="w-full py-8 text-center bg-gray-50 rounded-2xl text-gray-400 font-medium">
                    Check back later for exciting daily deals!
                  </div>
                )}
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <section className="mb-8">
                <h2 className="text-lg font-bold text-dark mb-4">Explore Restaurants</h2>
                {loading ? <SkeletonGrid count={4} width="300px" /> : (
                  <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
                    {filteredRestaurants.slice(0, 6).map((restaurant) => (
                      <RestaurantCard key={restaurant.id} restaurant={restaurant} width="300px" onClick={() => navigate(`/restaurant/${restaurant.id}`)} />
                    ))}
                  </div>
                )}
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <section className="mb-8">
                <h2 className="text-lg font-bold text-dark mb-4">Most Tasty food</h2>
                {loading ? <SkeletonGrid count={3} width="300px" /> : (
                  <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
                    {topRated.slice(0, 4).map((restaurant) => (
                      <RestaurantCard key={restaurant.id} restaurant={restaurant} width="300px" onClick={() => navigate(`/restaurant/${restaurant.id}`)} />
                    ))}
                  </div>
                )}
              </section>
            </ScrollReveal>
          </div>
        </div>

        <BottomNavigation />
        <LocationModal isOpen={showLocationModal} onClose={() => setShowLocationModal(false)} onSubmit={updateLocation} savedForm={savedForm} />
      </div>
    </>
  );
};

export default HomeScreen;
