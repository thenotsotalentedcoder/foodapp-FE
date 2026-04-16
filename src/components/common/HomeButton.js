import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiHome } from 'react-icons/fi';

const HomeButton = () => {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate('/')}
      className="p-2 rounded-full hover:bg-gray-100 transition-colors flex-shrink-0"
      title="Go to Home"
    >
      <FiHome className="w-5 h-5 text-gray-600" />
    </button>
  );
};

export default HomeButton;
