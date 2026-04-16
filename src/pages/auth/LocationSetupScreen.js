import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch, FiMapPin } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { customerAPI } from '../../api/customer';

const LocationSetupScreen = () => {
  const navigate = useNavigate();
  const { customerId, isAuthenticated } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    label: '',
    streetAddress: '',
    houseNumber: '',
    area: '',
    city: '',
    zipCode: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.label || !formData.streetAddress || !formData.houseNumber) {
      alert('Please fill in all required fields marked with *');
      return;
    }

    const fullAddress = `${formData.houseNumber}, ${formData.streetAddress}, ${formData.area}`;
    localStorage.setItem('userAddress', fullAddress);
    localStorage.setItem('userCity', formData.city);
    localStorage.setItem('locationSet', 'true');

    if (isAuthenticated && customerId) {
      setIsSaving(true);
      try {
        await customerAPI.addAddress(customerId, {
          label: formData.label,
          streetAddress: formData.streetAddress,
          houseNumber: formData.houseNumber,
          area: formData.area,
          city: formData.city,
          postalCode: formData.zipCode,
        });
      } catch (err) {
        console.error('Failed to save address to backend:', err);
      } finally {
        setIsSaving(false);
      }
    }

    navigate('/home');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="flex items-center p-4 border-b">
        <h1 className="text-xl font-semibold">Pin Your Location</h1>
      </div>

      <div className="relative h-80 bg-gray-200">
        <div className="absolute top-4 left-4 right-4">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search area, street or landmark..." className="w-full pl-10 pr-4 py-3 bg-white rounded-lg shadow-sm" />
          </div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <FiMapPin className="w-8 h-8 text-primary mx-auto mb-2" />
            <p className="text-gray-600">Interactive Map</p>
          </div>
        </div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-6 h-6 bg-primary rounded-full border-4 border-white shadow-lg"></div>
        </div>
      </div>

      <div className="p-6">
        <h2 className="text-xl font-semibold mb-6">Confirm Address</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" name="label" value={formData.label} onChange={handleChange} placeholder="Label (e.g. Home, Office) *"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" required />
          <input type="text" name="streetAddress" value={formData.streetAddress} onChange={handleChange} placeholder="Street Address *"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" required />
          <input type="text" name="houseNumber" value={formData.houseNumber} onChange={handleChange} placeholder="House / Flat Number *"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" required />
          <input type="text" name="area" value={formData.area} onChange={handleChange} placeholder="Area"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" />
          <div className="grid grid-cols-2 gap-4">
            <input type="text" name="city" value={formData.city} onChange={handleChange} placeholder="City"
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" />
            <input type="text" name="zipCode" value={formData.zipCode} onChange={handleChange} placeholder="Zip Code"
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" />
          </div>
          <button type="submit" disabled={isSaving}
            className="w-full bg-primary text-white py-4 rounded-lg font-semibold text-lg mt-8 hover:bg-opacity-90 transition-colors disabled:opacity-50">
            {isSaving ? 'Saving...' : 'Save & Continue'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LocationSetupScreen;
