import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiStar, FiClock } from 'react-icons/fi';
import { restaurantsAPI, transformMenuItem } from '../../api/restaurants';
import { SkeletonBlock } from '../../components/common/Skeleton';
import useSideBackground from '../../hooks/useSideBackground';

import HomeButton from '../../components/common/HomeButton';

const DollarFoodScreen = () => {
  const navigate = useNavigate();
  useSideBackground();
  const [dollarItems, setDollarItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDollarItems = async () => {
      try {
        const data = await restaurantsAPI.getOneDollarItems();
        const transformed = Array.isArray(data)
          ? data.map((item) => {
              if (item.menuItems) {
                return {
                  ...item,
                  menuItems: item.menuItems.map(transformMenuItem),
                };
              }
              return transformMenuItem(item);
            })
          : [];

        const flatItems = transformed.flatMap((item) => {
          if (item.menuItems) {
            return item.menuItems.map((mi) => ({
              ...mi,
              restaurantName: item.businessName || item.name || '',
              restaurantId: item._id || item.id || '',
            }));
          }
          return [item];
        });
        setDollarItems(flatItems);
      } catch (err) {
        console.error('Failed to fetch dollar items:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDollarItems();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white px-4 py-4 shadow-sm flex items-center justify-between sticky top-0 z-10 border-b border-gray-100">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="mr-4"><FiArrowLeft className="w-6 h-6" /></button>
          <h1 className="text-xl font-semibold">Dollar Food</h1>
        </div>
        <HomeButton />
      </div>

      <div className="px-4 py-4 pb-20">
        {loading ? (
          <div className="grid grid-cols-2 gap-4">{[1,2,3,4].map(i => <SkeletonBlock key={i} className="h-56 !rounded-2xl" />)}</div>
        ) : dollarItems.length > 0 ? (
          <div className="grid grid-cols-2 gap-4">
            {dollarItems.map((item, idx) => (
              <div key={item.id || idx} onClick={() => navigate(`/restaurant/${item.restaurantId}`)}
                className="bg-white rounded-2xl shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow relative">
                <div className="absolute top-3 left-3 z-10">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                    <div className="w-4 h-4 bg-white transform rotate-45"></div>
                  </div>
                </div>
                <div className="h-32 bg-gray-200 overflow-hidden">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                  ) : <div className="w-full h-full flex items-center justify-center text-4xl">🍽️</div>}
                </div>
                <div className="p-3">
                  <h3 className="font-semibold text-sm mb-1 truncate">{item.name}</h3>
                  <p className="text-primary font-bold text-lg mb-1">${item.price?.toFixed(2)}</p>
                  {item.restaurantName && <p className="text-xs text-gray-500 mb-1">{item.restaurantName}</p>}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="text-6xl mb-4">💰</div>
            <h2 className="text-xl font-semibold text-dark mb-2">No dollar foods found</h2>
            <p className="text-gray-600 text-center mb-4">We don't have any $1 food items available right now.</p>
            <button onClick={() => navigate('/')} className="bg-primary text-white px-8 py-4 rounded-xl font-semibold text-lg">Explore other restaurants</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DollarFoodScreen;
