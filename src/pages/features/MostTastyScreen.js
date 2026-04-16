import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiStar, FiClock } from 'react-icons/fi';
import { restaurantsAPI } from '../../api/restaurants';
import { SkeletonBlock } from '../../components/common/Skeleton';
import useSideBackground from '../../hooks/useSideBackground';

import HomeButton from '../../components/common/HomeButton';

const MostTastyScreen = () => {
  const navigate = useNavigate();
  useSideBackground();
  const [topRated, setTopRated] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTopRated = async () => {
      try {
        const data = await restaurantsAPI.getTopRated();
        setTopRated(data);
      } catch (err) {
        console.error('Failed to fetch top rated:', err);
        try {
          const all = await restaurantsAPI.getAll();
          setTopRated(all.filter(r => r.rating >= 4.5));
        } catch (e) {
          console.error('Fallback also failed:', e);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchTopRated();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white px-4 py-4 shadow-sm flex items-center justify-between sticky top-0 z-10 border-b border-gray-100">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="mr-4"><FiArrowLeft className="w-6 h-6" /></button>
          <h1 className="text-xl font-semibold">Most Tasty</h1>
        </div>
        <HomeButton />
      </div>

      <div className="px-4 py-4 pb-20">
        {loading ? (
          <div className="max-w-2xl mx-auto grid grid-cols-2 gap-4">{[1,2,3,4].map(i => <SkeletonBlock key={i} className="h-56 !rounded-xl" />)}</div>
        ) : topRated.length > 0 ? (
          <div className="max-w-2xl mx-auto grid grid-cols-2 gap-4">
            {topRated.map((restaurant) => (
              <div key={restaurant.id} onClick={() => navigate(`/restaurant/${restaurant.id}`)}
                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
                <div className="aspect-square bg-gray-200 flex items-center justify-center overflow-hidden">
                  {restaurant.imageUrl ? (
                    <img src={restaurant.imageUrl} alt={restaurant.name} className="w-full h-full object-cover" onError={(e) => { e.target.style.display = 'none'; }} />
                  ) : <span className="text-4xl">🍽️</span>}
                </div>
                <div className="p-3">
                  <h3 className="font-semibold text-base mb-1">{restaurant.name}</h3>
                  <p className="text-gray-600 text-sm mb-2">{restaurant.cuisine}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center"><FiStar className="w-4 h-4 text-yellow-500 mr-1" /><span className="font-semibold">{restaurant.rating}</span></div>
                    <div className="flex items-center"><FiClock className="w-4 h-4 mr-1" /><span>{restaurant.deliveryTime}</span></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="text-6xl mb-4">⭐</div>
            <h2 className="text-xl font-semibold text-dark mb-2">No top-rated restaurants found</h2>
            <p className="text-gray-600 text-center mb-4">We don't have restaurants rated above 4.5 stars yet.</p>
            <button onClick={() => navigate('/home')} className="bg-primary text-white px-8 py-4 rounded-xl font-semibold text-lg">Explore other restaurants</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MostTastyScreen;
