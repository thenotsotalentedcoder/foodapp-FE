import React, { createContext, useContext, useState, useEffect } from 'react';

const LocationContext = createContext();

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
};

export const LocationProvider = ({ children }) => {
  const [userAddress, setUserAddress] = useState('');
  const [userCity, setUserCity] = useState('');
  const [savedForm, setSavedForm] = useState(null);
  const [showLocationModal, setShowLocationModal] = useState(false);

  useEffect(() => {
    const savedAddress = localStorage.getItem('userAddress');
    const savedCity = localStorage.getItem('userCity');
    const savedFormData = localStorage.getItem('userAddressForm');
    if (savedAddress && savedCity) {
      setUserAddress(savedAddress);
      setUserCity(savedCity);
    }
    if (savedFormData) {
      try { setSavedForm(JSON.parse(savedFormData)); } catch (e) {}
    }
  }, []);

  const updateLocation = (address, city, formData) => {
    localStorage.setItem('userAddress', address);
    localStorage.setItem('userCity', city);
    if (formData) localStorage.setItem('userAddressForm', JSON.stringify(formData));
    setUserAddress(address);
    setUserCity(city);
    if (formData) setSavedForm(formData);
    setShowLocationModal(false);
  };

  const value = {
    userAddress,
    userCity,
    savedForm,
    showLocationModal,
    setShowLocationModal,
    updateLocation
  };

  return (
    <LocationContext.Provider value={value}>
      {children}
    </LocationContext.Provider>
  );
};