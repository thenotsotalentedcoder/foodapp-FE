import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiStar } from 'react-icons/fi';
import { countriesAPI } from '../../api/countries';
import { SkeletonDetailPage } from '../../components/common/Skeleton';

import HomeButton from '../../components/common/HomeButton';

const CountryDetailScreen = () => {
  const { countryName } = useParams();
  const navigate = useNavigate();

  const [restaurants, setRestaurants] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [countryInfo, setCountryInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  const isObjectId = /^[a-f\d]{24}$/i.test(countryName);

  useEffect(() => {
    const fetchData = async () => {
      try {
        let countryId = countryName;

        if (!isObjectId) {
          const allCountries = await countriesAPI.getAll();
          const displayName = countryName.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
          const found = allCountries.find(c => c.name.toLowerCase().includes(displayName.toLowerCase()));
          setCountryInfo(found || { name: displayName });
          countryId = found?.id;
        } else {
          const allCountries = await countriesAPI.getAll();
          const found = allCountries.find(c => c.id === countryName);
          setCountryInfo(found || { name: 'Country' });
        }

        if (!countryId) { setLoading(false); return; }

        const [restaurantsData, menuData] = await Promise.all([
          countriesAPI.getRestaurantsByCountry(countryId),
          countriesAPI.getMenuItemsByCountry(countryId).catch(() => []),
        ]);

        setMenuItems(menuData);

        // If API returned restaurants use them, otherwise derive unique restaurants from menu items
        if (restaurantsData.length > 0) {
          setRestaurants(restaurantsData);
        } else if (menuData.length > 0) {
          const seen = new Set();
          const unique = menuData.reduce((acc, item) => {
            if (item.restaurantId && !seen.has(item.restaurantId)) {
              seen.add(item.restaurantId);
              acc.push({ id: item.restaurantId, name: item._raw?.restaurantId?.businessName || 'Restaurant', imageUrl: null, rating: 0, deliveryTime: '30 min' });
            }
            return acc;
          }, []);
          setRestaurants(unique);
        }
      } catch (err) {
        console.error('Failed to fetch country data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [countryName]);

  const displayName = countryInfo?.name || countryName.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  if (loading) return <SkeletonDetailPage />;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white px-4 py-4 shadow-sm flex items-center justify-between sticky top-0 z-10 border-b border-gray-100">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="mr-4"><FiArrowLeft className="w-6 h-6" /></button>
          <div className="flex items-center gap-3">
            {countryInfo?.flag && (
              <img src={countryInfo.flag} alt={displayName} className="w-8 h-6 object-cover rounded shadow-sm" onError={e => { e.target.style.display = 'none'; }} />
            )}
            <h1 className="text-xl font-semibold">{displayName}</h1>
          </div>
        </div>
        <HomeButton />
      </div>

      <div className="max-w-2xl mx-auto px-4 py-4 pb-20">
        {restaurants.length > 0 || menuItems.length > 0 ? (
          <>
            {countryInfo?.flag && (
              <div className="mb-6 flex items-center gap-4 bg-white rounded-2xl p-4 shadow-sm">
                <img src={countryInfo.flag} alt={displayName} className="w-20 h-14 object-cover rounded-xl shadow" onError={e => { e.target.style.display = 'none'; }} />
                <div>
                  <h2 className="text-xl font-bold text-gray-800">{displayName}</h2>
                  {countryInfo?.cuisineName && <p className="text-sm text-gray-500">{countryInfo.cuisineName} Cuisine</p>}
                </div>
              </div>
            )}

            {menuItems.length > 0 && (
              <div className="mb-6">
                <h2 className="text-lg font-bold text-gray-800 mb-3">Menu Items</h2>
                <div className="grid grid-cols-2 gap-4">
                  {menuItems.slice(0, 4).map((item) => (
                    <div key={item.id} onClick={() => navigate(`/restaurant/${item.restaurantId}`)}
                      className="bg-white rounded-2xl shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow">
                      <div className="h-32 bg-gray-200 overflow-hidden">
                        {item.imageUrl
                          ? <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" onError={e => { e.target.style.display = 'none'; }} />
                          : <div className="w-full h-full flex items-center justify-center text-4xl">🍽️</div>}
                      </div>
                      <div className="p-3">
                        <h3 className="font-semibold text-sm mb-1 truncate">{item.name}</h3>
                        <p className="text-primary font-bold text-lg">${item.price?.toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h2 className="text-lg font-bold text-gray-800 mb-3">Restaurants in {displayName}</h2>
              <div className="space-y-3">
                {restaurants.map((restaurant) => (
                  <div key={restaurant.id} onClick={() => navigate(`/restaurant/${restaurant.id}`)}
                    className="bg-white rounded-2xl shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow">
                    <div className="flex items-center p-4 gap-4">
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0 flex items-center justify-center">
                        {restaurant.imageUrl
                          ? <img src={restaurant.imageUrl} alt={restaurant.name} className="w-full h-full object-cover" onError={e => { e.target.style.display = 'none'; }} />
                          : <span className="text-3xl">🍽️</span>}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-gray-800 truncate">{restaurant.name}</h3>
                        {restaurant.cuisine && <p className="text-sm text-gray-500 truncate">{restaurant.cuisine}</p>}
                        <div className="flex items-center gap-3 mt-1">
                          {restaurant.rating > 0 && (
                            <span className="flex items-center gap-1 text-sm text-gray-600">
                              <FiStar className="w-3 h-3 text-yellow-500" />{restaurant.rating}
                            </span>
                          )}
                          {restaurant.deliveryTime && <span className="text-xs text-gray-400">{restaurant.deliveryTime}</span>}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center px-4">
            <div className="text-6xl mb-4">🍽️</div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">No Restaurants Available</h3>
            <p className="text-gray-500 mb-6">No restaurants are available for this country at this time.</p>
            <button onClick={() => navigate('/')} className="bg-primary text-white px-8 py-4 rounded-2xl font-semibold text-lg">Explore other restaurants</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CountryDetailScreen;
