import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiSearch, FiChevronRight } from 'react-icons/fi';
import { cuisinesAPI } from '../../api/cuisines';
import { SkeletonBlock } from '../../components/common/Skeleton';
import useSideBackground from '../../hooks/useSideBackground';

import HomeButton from '../../components/common/HomeButton';

const CuisinesScreen = () => {
  useSideBackground();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [cuisines, setCuisines] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCuisines = async () => {
      try {
        const data = await cuisinesAPI.getAll();
        setCuisines(data);
      } catch (err) {
        console.error('Failed to fetch cuisines:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCuisines();
  }, []);

  const filteredCuisines = cuisines.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white px-4 py-4 shadow-sm flex items-center justify-between sticky top-0 z-10 border-b border-gray-100">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="mr-4"><FiArrowLeft className="w-6 h-6" /></button>
          <h1 className="text-xl font-semibold">All Cuisines</h1>
        </div>
        <HomeButton />
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="bg-white px-4 pb-4">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-lg" />
          </div>
        </div>

        <div className="px-4 pb-4">
          {loading ? (
            [1,2,3,4].map(i => <SkeletonBlock key={i} className="h-20 mb-3 !rounded-xl" />)
          ) : (
            filteredCuisines.map((cuisine) => (
              <div key={cuisine.id} onClick={() => navigate(`/cuisine/${cuisine.id}`)}
                className="bg-white rounded-xl p-4 mb-3 shadow-sm flex items-center cursor-pointer hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-gray-200 rounded-xl flex items-center justify-center mr-4 overflow-hidden">
                  {cuisine.imageUrl ? (
                    <img src={cuisine.imageUrl} alt={cuisine.name} className="w-full h-full object-cover"
                      onError={(e) => { e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIGZpbGw9IiNGM0Y0RjYiLz48L3N2Zz4='; }} />
                  ) : <span className="text-2xl">🍽️</span>}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{cuisine.name}</h3>
                  <p className="text-gray-600 text-sm">{cuisine.description}</p>
                </div>
                <FiChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CuisinesScreen;
