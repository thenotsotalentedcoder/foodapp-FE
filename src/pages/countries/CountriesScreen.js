import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiSearch, FiChevronRight } from 'react-icons/fi';
import { countriesAPI } from '../../api/countries';
import { SkeletonBlock } from '../../components/common/Skeleton';
import useSideBackground from '../../hooks/useSideBackground';

import HomeButton from '../../components/common/HomeButton';

const CountriesScreen = () => {
  useSideBackground();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const data = await countriesAPI.getAll();
        setCountries(data);
      } catch (err) {
        console.error('Failed to fetch countries:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCountries();
  }, []);

  const filteredCountries = countries.filter(country =>
    country.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white px-4 py-4 shadow-sm flex items-center justify-between sticky top-0 z-10 border-b border-gray-100">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="mr-4"><FiArrowLeft className="w-6 h-6" /></button>
          <h1 className="text-xl font-semibold">All Countries</h1>
        </div>
        <HomeButton />
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="bg-white px-4 pt-4 pb-4">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-lg" />
          </div>
        </div>
        <div className="px-4 pb-4">
          {loading ? (
            [1,2,3,4].map(i => <SkeletonBlock key={i} className="h-20 mb-3 !rounded-xl" />)
          ) : (
            filteredCountries.map((country) => (
              <div key={country.id} onClick={() => navigate(`/country/${country.id}`)}
                className="bg-white rounded-xl p-4 mb-3 shadow-sm flex items-center cursor-pointer hover:shadow-md transition-shadow">
                <div className="w-16 h-11 rounded-lg overflow-hidden mr-4 flex-shrink-0 border border-gray-100 shadow-sm">
                  {country.flag ? (
                    <img src={country.flag} alt={`${country.name} flag`} className="w-full h-full object-cover"
                      onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.innerHTML = '<span style="font-size:1.5rem;display:flex;align-items:center;justify-content:center;height:100%">🌍</span>'; }} />
                  ) : <span className="text-2xl flex items-center justify-center h-full">🌍</span>}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-base">{country.name}</h3>
                  {country.cuisineName && <p className="text-gray-400 text-xs">{country.cuisineName}</p>}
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

export default CountriesScreen;
