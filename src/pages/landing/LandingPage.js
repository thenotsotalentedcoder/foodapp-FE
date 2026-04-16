import React, { useState, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiUser, FiChevronRight, FiX, FiMapPin, FiChevronDown } from 'react-icons/fi';
import { restaurantsAPI } from '../../api/restaurants';
import { cuisinesAPI } from '../../api/cuisines';
import RestaurantCard from '../../components/cards/RestaurantCard';
import FeatureCard from '../../components/cards/FeatureCard';
import LoginModal from '../../components/common/LoginModal';
import SignUpModal from '../../components/common/SignUpModal';
import CartSidePanel from '../../components/cart/CartSidePanel';
import ProfileDropdown from '../../components/common/ProfileDropdown';
import LocationModal from '../../components/common/LocationModal';
import AddressManagerModal from '../../components/common/AddressManagerModal';
import { SkeletonCard, SkeletonCuisineChip } from '../../components/common/Skeleton';
import { ScrollReveal, StaggerContainer, StaggerItem } from '../../components/common/MotionWrappers';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useLocation } from '../../context/LocationContext';
import { useAddress } from '../../context/AddressContext';

const CONTENT_WIDTH = { maxWidth: '1200px', margin: '0 auto' };

const LandingPage = () => {
  const navigate = useNavigate();
  const { getCartItemCount, setIsCartOpen, isCartOpen, scheduledDates, scheduledCarts, setScheduledDatesInContext } = useCart();
  const removeScheduledDate = (date) => setScheduledDatesInContext(scheduledDates.filter(d => d !== date));
  const { isAuthenticated } = useAuth();
  const { showLocationModal, setShowLocationModal, updateLocation, savedForm } = useLocation();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignUpModal, setShowSignUpModal] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [openCuisineDropdown, setOpenCuisineDropdown] = useState(null);
  const [restaurants, setRestaurants] = useState([]);
  const [cuisines, setCuisines] = useState([]);
  const [cuisineRestaurants, setCuisineRestaurants] = useState([]);
  const [cuisineLoading, setCuisineLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [headerHidden, setHeaderHidden] = useState(false);
  const cuisineScrollRef = useRef(null);
  const { getDisplayAddress } = useAddress();
  const [showAddressManager, setShowAddressManager] = useState(false);
  const addressBtnRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setHeaderHidden(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollCuisines = () => {
    const el = cuisineScrollRef.current;
    if (el) el.scrollBy({ left: 200, behavior: 'smooth' });
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [restaurantsData, cuisinesData] = await Promise.all([
          restaurantsAPI.getAll(),
          cuisinesAPI.getAll(),
        ]);
        setRestaurants(restaurantsData);
        setCuisines(cuisinesData);
      } catch (err) {
        console.error('Failed to fetch data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const features = [
    { icon: 'countries',       title: 'Country',       subtitle: 'Explore cuisines',  path: '/countries' },
    { icon: 'dollar-food',     title: 'Dollar Food',   subtitle: 'Budget friendly',   path: '/dollar-food' },
    { icon: 'offers',          title: 'Most Tasty',    subtitle: 'Top rated',         path: '/most-tasty' },
    { icon: 'one-day-to-week', title: '1 day to week', subtitle: 'Schedule orders',   path: '/one-day-to-week' },
  ];

  const handleCuisineClick = async (cuisine) => {
    const key = cuisine.id || cuisine.name;
    if (openCuisineDropdown === key) { setOpenCuisineDropdown(null); return; }
    setOpenCuisineDropdown(key);
    setCuisineRestaurants([]);
    setCuisineLoading(true);
    try {
      let results = cuisine.id ? await cuisinesAPI.getRestaurantsByCuisine(cuisine.id) : [];
      if (results.length === 0) results = restaurants.filter(r => r.cuisine.toLowerCase().includes(cuisine.name.toLowerCase()));
      setCuisineRestaurants(results);
    } catch (e) {
      setCuisineRestaurants(restaurants.filter(r => r.cuisine.toLowerCase().includes(cuisine.name.toLowerCase())));
    } finally {
      setCuisineLoading(false);
    }
  };

  const getDateInfo = (date) => {
    const m = { 28:'Wed/Jan',29:'Thu/Jan',30:'Fri/Jan',31:'Sat/Jan',1:'Sun/Feb',2:'Mon/Feb',3:'Tue/Feb' };
    const [day, month] = (m[date] || 'Day/Month').split('/');
    return { day, month };
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FFFFFF' }}>

      {/* Header — contains cart + profile icons */}
      <header className="bg-primary" style={{ height: '80px', position: 'relative', zIndex: 100 }}>
        <div style={{ padding: '0 40px', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <p className="text-white font-black text-4xl italic leading-tight" style={{ fontFamily: 'Urbanist, sans-serif' }}>Welcome to Taste</p>

          {/* Address display — only when authenticated */}
          {isAuthenticated && (
            <button
              ref={addressBtnRef}
              onClick={() => setShowAddressManager(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 transition-colors max-w-xs"
            >
              <FiMapPin className="w-4 h-4 text-white flex-shrink-0" />
              <span className="text-white text-sm font-semibold truncate max-w-[200px]">
                {getDisplayAddress() || 'Select address'}
              </span>
              <FiChevronDown className="w-4 h-4 text-white flex-shrink-0" />
            </button>
          )}

          <div className="flex items-center gap-3">
            {!isAuthenticated && (
              <>
                <button onClick={() => setShowLoginModal(true)}
                  className="px-4 py-1.5 rounded-full font-semibold text-sm border border-white/60 text-white hover:bg-white/10 transition-colors">
                  Log in
                </button>
                <button onClick={() => setShowSignUpModal(true)}
                  className="px-4 py-1.5 rounded-full font-semibold text-sm bg-white text-primary hover:opacity-90 transition-opacity">
                  Sign up
                </button>
              </>
            )}
            <button onClick={() => setIsCartOpen(true)} className="p-2 rounded-full hover:bg-white/10 transition-colors relative">
              <FiShoppingCart className="w-5 h-5 text-white" />
              {getCartItemCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-white text-primary text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {getCartItemCount()}
                </span>
              )}
            </button>
            <div className="relative">
              <button onClick={() => setShowProfileDropdown(p => !p)} className="p-2 rounded-full hover:bg-white/10 transition-colors">
                <FiUser className="w-5 h-5 text-white" />
              </button>
              {!headerHidden && (
                <ProfileDropdown
                  isOpen={showProfileDropdown}
                  onClose={() => setShowProfileDropdown(false)}
                  onLoginClick={() => { setShowProfileDropdown(false); setShowLoginModal(true); }}
                />
              )}
            </div>
            <img
              src={`${process.env.PUBLIC_URL}/assets/images/logo.png`}
              alt="Taste Logo"
              style={{ maxHeight: '52px', width: 'auto', objectFit: 'contain', display: 'block', flexShrink: 0, borderRadius: '10px' }}
            />
          </div>
        </div>
      </header>

      {/* Floating icons — visible only when scrolled past header, hidden when cart is open */}
      <div style={{ position: 'fixed', top: '16px', right: '24px', zIndex: 9999, pointerEvents: headerHidden && !isCartOpen ? 'auto' : 'none' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          opacity: headerHidden && !isCartOpen ? 1 : 0,
          pointerEvents: headerHidden && !isCartOpen ? 'auto' : 'none',
          transition: 'opacity 0.25s ease',
        }}>
          {!isAuthenticated && (
            <>
              <button onClick={() => setShowLoginModal(true)}
                className="px-4 py-2 rounded-full font-semibold text-sm border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.12)' }}>Log in</button>
              <button onClick={() => setShowSignUpModal(true)}
                className="px-4 py-2 rounded-full font-semibold text-sm bg-primary text-white hover:opacity-90 transition-opacity"
                style={{ boxShadow: '0 2px 12px rgba(250,102,152,0.4)' }}>Sign up</button>
            </>
          )}
          <button onClick={() => setIsCartOpen(true)}
            className="p-2 rounded-full bg-white hover:bg-gray-50 transition-colors relative"
            style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.12)' }}>
            <FiShoppingCart className="w-5 h-5 text-gray-600" />
            {getCartItemCount() > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">{getCartItemCount()}</span>
            )}
          </button>
          <button onClick={() => setShowProfileDropdown(p => !p)}
            className="p-2 rounded-full bg-white hover:bg-gray-50 transition-colors"
            style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.12)' }}>
            <FiUser className="w-5 h-5 text-gray-600" />
          </button>
        </div>
        {headerHidden && !isCartOpen && (
          <ProfileDropdown
            isOpen={showProfileDropdown}
            onClose={() => setShowProfileDropdown(false)}
            onLoginClick={() => { setShowProfileDropdown(false); setShowLoginModal(true); }}
          />
        )}
      </div>

      <main style={{ position: 'relative', zIndex: 1 }}>
        {/* Hero */}
        <div style={{ position: 'relative' }}>
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: `url(${process.env.PUBLIC_URL}/assets/background.png)`,
            backgroundRepeat: 'repeat', backgroundSize: '700px',
            opacity: 0.30, filter: 'blur(2px)', zIndex: 0,
          }} />
          <div style={{ position: 'relative', zIndex: 2 }}>
            <div style={{ ...CONTENT_WIDTH, padding: '48px 24px 40px' }}>
              <div className="bg-white rounded-2xl p-8 flex items-center justify-between">
                <div className="flex-1">
                  <h2 className="font-bold text-gray-900 mb-2" style={{ fontSize: '2.8rem', lineHeight: '1.15' }}>Food delivered from the best</h2>
                  <h3 className="font-bold text-gray-900" style={{ fontSize: '2.8rem', lineHeight: '1.15' }}>restaurants and shops.</h3>
                </div>
                <div style={{ width: '180px', height: '180px', borderRadius: '32px', overflow: 'hidden', flexShrink: 0, marginLeft: '32px', padding: '12px' }}>
                  <img src={`${process.env.PUBLIC_URL}/assets/images/logo.png`}
                    alt="Taste Logo" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block', borderRadius: '20px' }} />
                </div>
              </div>
            </div>
            <div style={{ ...CONTENT_WIDTH, padding: '0 24px 48px' }}>
              <div className="bg-white rounded-2xl p-8 flex items-center gap-8 mx-auto" style={{ maxWidth: '780px' }}>
                <div className="bg-gray-100 p-3 rounded-xl flex-shrink-0">
                  <div className="w-20 h-20 bg-gray-200 flex items-center justify-center text-xs text-gray-500 font-semibold rounded-lg">QR Code</div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">
                    Unlock exclusive deals in our <span className="text-primary">mobile app</span>
                  </h3>
                  <p className="text-sm text-gray-500 mb-3">Meal for one, fast checkout, food deals — get it all on Taste.</p>
                  <div className="flex gap-2">
                    <a href="https://apps.apple.com" target="_blank" rel="noreferrer"
                      className="px-4 py-2 bg-gray-900 text-white rounded-lg text-xs font-semibold hover:opacity-90 transition-opacity">App Store</a>
                    <a href="https://play.google.com" target="_blank" rel="noreferrer"
                      className="px-4 py-2 bg-gray-900 text-white rounded-lg text-xs font-semibold hover:opacity-90 transition-opacity">Play Store</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div style={{ position: 'relative' }}>
          <div style={{
            position: 'absolute', left: 0, top: 0, bottom: 0,
            width: 'calc((100vw - 1200px) / 2)',
            backgroundImage: `url(${process.env.PUBLIC_URL}/assets/background.png)`,
            backgroundRepeat: 'repeat', backgroundSize: '700px',
            opacity: 0.30, filter: 'blur(2px)', zIndex: 0,
          }} />
          <div style={{
            position: 'absolute', right: 0, top: 0, bottom: 0,
            width: 'calc((100vw - 1200px) / 2)',
            backgroundImage: `url(${process.env.PUBLIC_URL}/assets/background.png)`,
            backgroundRepeat: 'repeat', backgroundSize: '700px',
            opacity: 0.30, filter: 'blur(2px)', zIndex: 0,
          }} />

          <div style={{ ...CONTENT_WIDTH, padding: '32px 24px 64px', position: 'relative', zIndex: 1 }}>

            {/* Scheduled orders */}
            {scheduledDates.length > 0 && (
              <div className="bg-white rounded-2xl p-5 mb-8 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
                    <span className="text-white text-base">📅</span>
                  </div>
                  <h3 className="font-bold text-base">Scheduled Orders</h3>
                </div>
                <div className="space-y-2">
                  {scheduledDates.map((date) => {
                    const info = getDateInfo(date);
                    const cart = scheduledCarts[String(date)];
                    return (
                      <div key={date} className="flex items-center gap-2">
                        <button onClick={() => navigate(`/scheduled-cart/${date}`)}
                          className="flex-1 flex items-center justify-between px-4 py-3 bg-pink-50 rounded-xl hover:bg-pink-100 transition-colors">
                          <div className="flex items-center gap-3">
                            <span className="text-xl font-bold text-primary">{date}</span>
                            <div className="text-left">
                              <p className="font-semibold text-sm text-gray-800">{info.day}, {info.month} {date}</p>
                              {cart?.restaurantName && <p className="text-xs text-gray-500">{cart.restaurantName}</p>}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {cart?.items?.length > 0 && (
                              <span className="bg-primary text-white text-xs px-2 py-1 rounded-full">
                                {cart.items.reduce((s, i) => s + i.quantity, 0)} items
                              </span>
                            )}
                            <span className="text-gray-400">›</span>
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

            {/* Features */}
            <div className="mb-8">
              <StaggerContainer className="grid grid-cols-4 gap-4">
                {features.map((feature, index) => (
                  <StaggerItem key={index}>
                    <div onClick={() => navigate(feature.path)} className="cursor-pointer">
                      <FeatureCard icon={feature.icon} title={feature.title} subtitle={feature.subtitle} isActive={false} />
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>

            {/* Cuisines */}
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Browse by Cuisine</h2>
              {loading ? (
                <div className="flex gap-3 pb-2">{[1,2,3,4].map(i => <SkeletonCuisineChip key={i} />)}</div>
              ) : (
                <div className="flex items-center gap-2">
                  <div ref={cuisineScrollRef} className="flex gap-3 overflow-x-auto hide-scrollbar pb-3 flex-1">
                    {cuisines.map((cuisine, index) => {
                      const key = cuisine.id || cuisine.name;
                      const isOpen = openCuisineDropdown === key;
                      return (
                        <div key={index} className="flex-shrink-0">
                          <button onClick={() => handleCuisineClick(cuisine)}
                            className={`px-5 py-2.5 rounded-full border-2 font-semibold text-sm transition-colors whitespace-nowrap ${isOpen ? 'bg-primary text-white border-primary' : 'bg-white text-gray-700 border-gray-200 hover:border-primary'}`}>
                            {cuisine.name}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                  <button onClick={scrollCuisines}
                    className="flex-shrink-0 w-9 h-9 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center hover:border-primary hover:bg-pink-50 transition-colors mb-3"
                    aria-label="Scroll cuisines right">
                    <FiChevronRight className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              )}
              {openCuisineDropdown && (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 mt-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-gray-800">
                      {cuisines.find(c => (c.id || c.name) === openCuisineDropdown)?.name} Restaurants
                    </h3>
                    <button onClick={() => setOpenCuisineDropdown(null)}
                      className="text-sm text-gray-400 hover:text-gray-600 font-medium">Close ✕</button>
                  </div>
                  <div className="grid grid-cols-3 gap-4 max-h-80 overflow-y-auto">
                    {cuisineLoading ? (
                      <div className="col-span-3 py-8 flex justify-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
                      </div>
                    ) : cuisineRestaurants.length > 0 ? (
                      cuisineRestaurants.map((r) => (
                        <button key={r.id} onClick={() => { setOpenCuisineDropdown(null); navigate(`/restaurant/${r.id}`); }}
                          className="p-3 text-left hover:bg-gray-50 rounded-xl transition-colors border border-gray-100 hover:border-primary">
                          <div className="w-full h-20 rounded-lg overflow-hidden bg-gray-100 mb-2 flex items-center justify-center">
                            {r.imageUrl
                              ? <img src={r.imageUrl} alt={r.name} className="w-full h-full object-cover" onError={e => { e.target.style.display = 'none'; }} />
                              : <span className="text-3xl">🍽️</span>}
                          </div>
                          <p className="font-semibold text-sm text-gray-800 truncate">{r.name}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{r.deliveryTime} · ⭐ {r.rating}</p>
                        </button>
                      ))
                    ) : (
                      <div className="col-span-3 py-8 text-center text-gray-400 text-sm">No restaurants available</div>
                    )}
                  </div>
                </div>
              )}
            </section>

            {/* All Restaurants */}
            <ScrollReveal>
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-5">All Restaurants</h2>
                {loading ? (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px' }}>
                    {[1,2,3].map(i => <SkeletonCard key={i} width="100%" />)}
                  </div>
                ) : (
                  <StaggerContainer style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px' }}>
                    {restaurants.map((restaurant) => (
                      <StaggerItem key={restaurant.id}>
                        <RestaurantCard restaurant={restaurant}
                          onClick={() => navigate(`/restaurant/${restaurant.id}`)}
                          onFavoriteClick={() => {}} />
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                )}
              </section>
            </ScrollReveal>

          </div>
        </div>
      </main>

      <CartSidePanel />
      <LocationModal isOpen={showLocationModal} onClose={() => setShowLocationModal(false)} onSubmit={updateLocation} savedForm={savedForm} />
      <AddressManagerModal isOpen={showAddressManager} onClose={() => setShowAddressManager(false)} anchorRef={addressBtnRef} />
      {showLoginModal && ReactDOM.createPortal(
        <LoginModal onClose={() => setShowLoginModal(false)} onSuccess={() => setShowLoginModal(false)}
          onSwitchToSignUp={() => { setShowLoginModal(false); setShowSignUpModal(true); }} />,
        document.body
      )}
      {showSignUpModal && ReactDOM.createPortal(
        <SignUpModal onClose={() => setShowSignUpModal(false)} onSuccess={() => setShowSignUpModal(false)} />,
        document.body
      )}
    </div>
  );
};

export default LandingPage;
