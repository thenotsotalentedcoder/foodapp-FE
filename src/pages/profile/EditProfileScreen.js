import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiCamera, FiUser } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { customerAPI } from '../../api/customer';

import HomeButton from '../../components/common/HomeButton';

const EditProfileScreen = () => {
  const navigate = useNavigate();
  const { customerId, isAuthenticated } = useAuth();
  const [profile, setProfile] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    profileImage: null,
  });
  const [imageFile, setImageFile] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [successMsg, setSuccessMsg] = useState('');

  const bgUrl = `${process.env.PUBLIC_URL}/assets/background.png`;

  useEffect(() => {
    const ids = ['ep-bg-left', 'ep-bg-right'];
    const [bgLeft, bgRight] = ids.map(id => {
      const el = document.createElement('div');
      el.id = id;
      return el;
    });

    const bgBase = {
      position: 'fixed', top: '56px', bottom: '0', width: '100px',
      backgroundImage: `url(${bgUrl})`,
      backgroundRepeat: 'repeat', backgroundSize: '320px',
      opacity: '0.25', filter: 'blur(1px)',
      pointerEvents: 'none', zIndex: '99999',
    };

    Object.assign(bgLeft.style,  { ...bgBase, left: '0' });
    Object.assign(bgRight.style, { ...bgBase, right: '0' });

    [bgLeft, bgRight].forEach(el => document.body.appendChild(el));
    return () => ids.forEach(id => { const el = document.getElementById(id); if (el) el.remove(); });
  }, [bgUrl]);

  useEffect(() => {
    if (!isAuthenticated || !customerId) {
      setLoading(false);
      return;
    }
    const fetchProfile = async () => {
      try {
        const data = await customerAPI.getProfile(customerId);
        setProfile({
          firstName: data.firstName || '',
          lastName: data.lastName || '',
          phone: data.phone || '',
          email: data.email || '',
          profileImage: data.profileImage || null,
        });
      } catch (err) {
        console.error('Failed to fetch profile:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [isAuthenticated, customerId]);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile(prev => ({ ...prev, profileImage: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    if (!customerId) return;
    setIsSaving(true);
    try {
      const formData = new FormData();
      formData.append('firstName', profile.firstName);
      formData.append('lastName', profile.lastName);
      formData.append('mobileNumber', profile.phone);
      if (imageFile) formData.append('image', imageFile);
      await customerAPI.updateProfile(customerId, formData);
      setSuccessMsg('Profile updated successfully');
      setTimeout(() => navigate('/'), 1500);
    } catch (err) {
      console.error('Failed to update profile:', err);
      alert(err.response?.data?.message || 'Failed to save changes.');
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white px-4 py-4 shadow-sm flex items-center justify-between sticky top-0 z-10 border-b border-gray-100">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="mr-4"><FiArrowLeft className="w-6 h-6" /></button>
          <h1 className="text-xl font-semibold">Edit Profile</h1>
        </div>
        <HomeButton />
      </div>

      {successMsg && (
        <div className="max-w-2xl mx-auto px-6 pt-4">
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl font-semibold text-sm">
            {successMsg}
          </div>
        </div>
      )}

      <div className="max-w-2xl mx-auto p-6">
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
              {profile.profileImage ? (
                <img src={profile.profileImage} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <FiUser className="w-12 h-12 text-gray-500" />
              )}
            </div>
            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="profile-image-upload" />
            <label htmlFor="profile-image-upload" className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center cursor-pointer">
              <FiCamera className="w-4 h-4 text-white" />
            </label>
          </div>
        </div>

        <div className="space-y-4">
          {[
            { label: 'First Name', name: 'firstName', type: 'text', restrict: 'letters' },
            { label: 'Last Name', name: 'lastName', type: 'text', restrict: 'letters' },
            { label: 'Phone Number', name: 'phone', type: 'tel', restrict: 'phone' },
            { label: 'Email', name: 'email', type: 'email', restrict: 'none', disabled: true },
          ].map(({ label, name, type, restrict, disabled }) => (
            <div key={name}>
              <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
              <input type={type} name={name} value={profile[name]} disabled={disabled}
                onChange={(e) => {
                  let val = e.target.value;
                  if (restrict === 'letters') val = val.replace(/[^a-zA-Z\s]/g, '');
                  if (restrict === 'phone') val = val.replace(/[^0-9+]/g, '');
                  setProfile(prev => ({ ...prev, [name]: val }));
                }}
                className={`w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent ${disabled ? 'bg-gray-100 text-gray-500' : ''}`} />
            </div>
          ))}

          <button onClick={handleSave} disabled={isSaving}
            className="w-full bg-primary text-white py-4 rounded-xl font-semibold text-lg mt-8 disabled:opacity-50">
            {isSaving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditProfileScreen;
