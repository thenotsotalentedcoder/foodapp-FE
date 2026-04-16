import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiShield, FiLock, FiEye, FiBell } from 'react-icons/fi';
import useSideBackground from '../../hooks/useSideBackground';

import HomeButton from '../../components/common/HomeButton';

const PrivacyScreen = () => {
  useSideBackground();
  const navigate = useNavigate();

  const privacySettings = [
    {
      icon: FiShield,
      title: 'Data Protection',
      description: 'Control how your data is used and shared',
      action: 'Manage'
    },
    {
      icon: FiLock,
      title: 'Account Security',
      description: 'Change password and security settings',
      action: 'Update'
    },
    {
      icon: FiEye,
      title: 'Privacy Preferences',
      description: 'Manage your privacy and visibility settings',
      action: 'Configure'
    },
    {
      icon: FiBell,
      title: 'Notification Settings',
      description: 'Control what notifications you receive',
      action: 'Customize'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 py-4 shadow-sm flex items-center justify-between sticky top-0 z-10 border-b border-gray-100">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="mr-4">
            <FiArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-semibold">Privacy & Security</h1>
        </div>
        <HomeButton />
      </div>

      <div className="max-w-2xl mx-auto p-4">
        {/* Privacy Overview */}
        <div className="bg-white rounded-xl p-6 mb-6 shadow-sm">
          <div className="text-center mb-4">
            <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiShield className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-lg font-semibold mb-2">Your Privacy Matters</h2>
            <p className="text-gray-600 text-sm">
              We're committed to protecting your personal information and giving you control over your data.
            </p>
          </div>
        </div>

        {/* Privacy Settings */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {privacySettings.map((setting, index) => {
            const Icon = setting.icon;
            return (
              <div key={index} className="p-4 border-b border-gray-100 last:border-b-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                      <Icon className="w-6 h-6 text-gray-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{setting.title}</h3>
                      <p className="text-gray-600 text-sm">{setting.description}</p>
                    </div>
                  </div>
                  <button className="text-primary font-medium">
                    {setting.action}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Privacy Policy */}
        <div className="mt-6 bg-white rounded-xl p-6 shadow-sm">
          <h3 className="font-semibold mb-3">Privacy Policy</h3>
          <p className="text-gray-600 text-sm mb-4">
            Read our complete privacy policy to understand how we collect, use, and protect your information.
          </p>
          <button className="text-primary font-medium">
            Read Privacy Policy
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrivacyScreen;