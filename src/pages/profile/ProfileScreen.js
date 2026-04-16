import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLocation } from '../../context/LocationContext';
import { useNavigate } from 'react-router-dom';
import { customerAPI } from '../../api/customer';
import BottomNavigation from '../../components/common/BottomNavigation';
import Icon from '../../components/common/Icon';
import ProfileOptionCard from '../../components/cards/ProfileOptionCard';

import HomeButton from '../../components/common/HomeButton';

const ProfileScreen = () => {
  const { user, logout, customerId, isAuthenticated } = useAuth();
  const { userAddress, userCity } = useLocation();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);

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

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    { icon: 'profile', label: 'Profile', path: '/edit-profile' },
    { icon: 'bag-outlined', label: 'My Orders', path: '/my-orders' },
    { icon: 'countries', label: 'Countries', path: '/countries' },
    { icon: 'dollar-food', label: 'Cuisines', path: '/cuisines' },
    { icon: 'privacy', label: 'Privacy & Security', path: '/privacy' },
    { icon: 'help', label: 'FAQs & Help Center', path: '/help' },
    { icon: 'terms', label: 'Terms & Conditions', path: '/terms' },
    { icon: 'rate', label: 'Rate Us', path: '/rate-us' },
  ];

  const displayName = profile
    ? `${profile.firstName} ${profile.lastName}`
    : user?.firstName
      ? `${user.firstName} ${user.lastName || ''}`
      : user?.email || 'Guest';

  const selectedAddress = profile?.addresses?.find(a => a.isSelected);
  const displayAddress = selectedAddress
    ? `${selectedAddress.houseNumber || ''} ${selectedAddress.streetAddress || ''}, ${selectedAddress.area || ''}`
    : userAddress || 'No address set';

  const bgUrl = `${process.env.PUBLIC_URL}/assets/background.png`;

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white px-4 py-4 shadow-sm sticky top-0 z-10 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-800">Profile</h1>
          <HomeButton />
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 mt-4">
        <div className="bg-white rounded-2xl p-4 shadow-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                {profile?.profileImage ? (
                  <img src={profile.profileImage} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <Icon name="profile" size={28} color="grey" />
                )}
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-800">Hello!</h2>
                <p className="text-gray-500 truncate max-w-[180px]">{displayName}</p>
                {profile?.phone && <p className="text-gray-400 text-sm">{profile.phone}</p>}
              </div>
            </div>
            <button onClick={handleLogout} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Icon name="logout" size={24} color="primary" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 mt-3">
        <div className="bg-white rounded-2xl p-4 shadow-md cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate('/location-setup')}>
          <div className="flex items-center gap-4">
            <Icon name="location" size={24} color="black" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-800 leading-tight">{displayAddress}</p>
              <p className="text-gray-500 text-base font-semibold mt-1">{selectedAddress?.city || userCity || ''}</p>
            </div>
            <Icon name="right" size={20} color="black" />
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 mt-3 mb-24">
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          {menuItems.map((item, index) => (
            <ProfileOptionCard key={index} icon={item.icon} text={item.label} onClick={() => navigate(item.path)}
              className={index !== menuItems.length - 1 ? 'border-b border-gray-100' : ''} />
          ))}
        </div>
      </div>

      <BottomNavigation />
    </div>
  );
};

export default ProfileScreen;
