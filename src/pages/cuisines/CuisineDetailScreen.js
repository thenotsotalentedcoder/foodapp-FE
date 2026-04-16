import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiStar, FiClock } from 'react-icons/fi';
import { cuisinesAPI } from '../../api/cuisines';
import { SkeletonDetailPage } from '../../components/common/Skeleton';

import HomeButton from '../../components/common/HomeButton';

const CuisineDetailScreen = () => {
  const { cuisineName } = useParams();
  const navigate = useNavigate();

  const [restaurants, setRestaurants] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [cuisineInfo, setCuisineInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  const isObjectId = /^[a-f\d]{24}$/i.test(cuisineName);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (isObjectId) {
          const [restaurantsData, menuData] = await Promise.all([
            cuisinesAPI.getRestaurantsByCuisine(cuisineName),
            cuisinesAPI.getMenuItemsByCuisine(cuisineName).catch(() => []),
          ]);
          setRestaurants(restaurantsData);
          setMenuItems(menuData);

          const allCuisines = await cuisinesAPI.getAll();
          const found = allCuisines.find(c => c.id === cuisineName);
          setCuisineInfo(found || { name: 'Cuisine' });
        } else {
          const allCuisines = await cuisinesAPI.getAll();
          const displayName = cuisineName.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
          const found = allCuisines.find(c => c.name.toLowerCase().includes(displayName.toLowerCase().replace(' cuisine', '')));
          setCuisineInfo(found || { name: displayName });

          if (found?.id) {
            const [restaurantsData, menuData] = await Promise.all([
              cuisinesAPI.getRestaurantsByCuisine(found.id),
              cuisinesAPI.getMenuItemsByCuisine(found.id).catch(() => []),
            ]);
            setRestaurants(restaurantsData);
            setMenuItems(menuData);
          }
        }
      } catch (err) {
        console.error('Failed to fetch cuisine data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [cuisineName, isObjectId]);

  const displayName = cuisineInfo?.name || cuisineName.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  if (loading) {
    return <SkeletonDetailPage />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white px-4 py-4 shadow-sm flex items-center justify-between sticky top-0 z-10 border-b border-gray-100">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="mr-4"><FiArrowLeft className="w-6 h-6" /></button>
          <h1 className="text-xl font-semibold">{displayName}</h1>
        </div>
        <HomeButton />
      </div>

      <div className="max-w-2xl mx-auto px-4 py-4 pb-20">
        {restaurants.length > 0 || menuItems.length > 0 ? (
          <>
            {cuisineInfo?.imageUrl && (
              <div className="mb-6">
                <div className="h-48 bg-gradient-to-r from-primary to-pink-400 rounded-2xl overflow-hidden">
                  <img src={cuisineInfo.imageUrl} alt={displayName} className="w-full h-full object-cover" onError={(e) => { e.target.style.display = 'none'; }} />
                </div>
                <h2 className="text-2xl font-bold text-center mt-4 mb-6">{displayName.replace(/\s*Cuisine\s*$/i, '')}</h2>
              </div>
            )}

            {menuItems.length > 0 && (
              <div className="grid grid-cols-2 gap-4 mb-8">
                {menuItems.slice(0, 4).map((item) => (
                  <div key={item.id} onClick={() => navigate(`/restaurant/${item.restaurantId}`)}
                    className="bg-white rounded-2xl shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow">
                    <div className="h-32 bg-gray-200 overflow-hidden">
                      {item.imageUrl ? (
                        <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" onError={(e) => { e.target.style.display = 'none'; }} />
                      ) : <div className="w-full h-full flex items-center justify-center text-4xl">🍽️</div>}
                    </div>
                    <div className="p-3">
                      <h3 className="font-semibold text-sm mb-1 truncate">{item.name}</h3>
                      <p className="text-primary font-bold text-lg mb-1">${item.price?.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Explore {displayName} Restaurants</h2>
              <div className="space-y-4">
                {restaurants.map((restaurant) => (
                  <div key={restaurant.id} onClick={() => navigate(`/restaurant/${restaurant.id}`)}
                    className="bg-white rounded-2xl shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow relative">
                    <div className="h-40 bg-gradient-to-r from-green-400 to-green-600 relative overflow-hidden">
                      {restaurant.imageUrl && <img src={restaurant.imageUrl} alt={restaurant.name} className="w-full h-full object-cover" onError={(e) => { e.target.style.display = 'none'; }} />}
                      <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-white font-bold text-xl mb-1">{restaurant.name}</h3>
                            <p className="text-white text-sm opacity-90">{restaurant.cuisine}</p>
                          </div>
                          <div className="flex items-center">
                            <FiStar className="w-4 h-4 text-yellow-400 mr-1" />
                            <span className="text-white font-semibold">{restaurant.rating}</span>
                          </div>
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
            <p className="text-gray-500 mb-6">No restaurants are available for this cuisine at this time.</p>
            <button onClick={() => navigate('/')} className="bg-primary text-white px-8 py-4 rounded-2xl font-semibold text-lg">Explore other restaurants</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CuisineDetailScreen;
