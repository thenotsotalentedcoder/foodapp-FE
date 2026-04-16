import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';
import { customerAPI } from '../api/customer';

const AddressContext = createContext();

export const useAddress = () => {
  const ctx = useContext(AddressContext);
  if (!ctx) throw new Error('useAddress must be used within AddressProvider');
  return ctx;
};

const storageKey = (userId) => `addresses_${userId}`;

export const AddressProvider = ({ children }) => {
  const { isAuthenticated, customerId } = useAuth();
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isAuthenticated || !customerId) {
      setSavedAddresses([]);
      setSelectedAddress(null);
      return;
    }
    const fetchAddresses = async () => {
      setLoading(true);
      try {
        const profile = await customerAPI.getProfile(customerId);
        const addrs = profile.addresses || [];
        // DEBUG: log all field names of first address
        if (addrs.length > 0) {
          console.log('[AddressDebug] all fields:', Object.keys(addrs[0]));
          console.log('[AddressDebug] full object:', JSON.stringify(addrs[0]));
        }
        setSavedAddresses(addrs);
        localStorage.setItem(storageKey(customerId), JSON.stringify(addrs));
        const sel = addrs.find(a => a.isSelected) || addrs[0] || null;
        setSelectedAddress(sel);
      } catch (e) {
        try {
          const raw = localStorage.getItem(storageKey(customerId));
          if (raw) {
            const addrs = JSON.parse(raw);
            setSavedAddresses(addrs);
            setSelectedAddress(addrs.find(a => a.isSelected) || addrs[0] || null);
          }
        } catch (_) {}
      } finally {
        setLoading(false);
      }
    };
    fetchAddresses();
  }, [isAuthenticated, customerId]);

  const persist = useCallback((addrs) => {
    if (customerId) localStorage.setItem(storageKey(customerId), JSON.stringify(addrs));
  }, [customerId]);

  const addAddress = useCallback(async (streetAddress, city, formData) => {
    if (!customerId) return;
    const payload = {
      label: 'Home',
      area: formData?.streetAddress || streetAddress,
      city: formData?.city || city,
      state: formData?.state || '',
      postalCode: formData?.zipCode || '',
      lat: formData?.lat || null,
      lng: formData?.lng || null,
      isSelected: true,
    };
    try {
      const updated = await customerAPI.addAddress(customerId, payload);
      const addrs = updated.addresses || [];
      const newAddr = addrs[addrs.length - 1];
      const marked = addrs.map(a => ({ ...a, isSelected: a._id === newAddr?._id }));
      setSavedAddresses(marked);
      setSelectedAddress(newAddr || null);
      persist(marked);
    } catch (e) {
      const newAddr = { _id: `local_${Date.now()}`, ...payload };
      const marked = [...savedAddresses.map(a => ({ ...a, isSelected: false })), newAddr];
      setSavedAddresses(marked);
      setSelectedAddress(newAddr);
      persist(marked);
    }
  }, [customerId, savedAddresses, persist]);

  const selectAddress = useCallback(async (addr) => {
    const marked = savedAddresses.map(a => ({ ...a, isSelected: a._id === addr._id }));
    setSavedAddresses(marked);
    setSelectedAddress(addr);
    persist(marked);
    try {
      if (customerId && addr._id && !addr._id.startsWith('local_')) {
        await customerAPI.selectAddress(customerId, addr._id);
      }
    } catch (e) {}
  }, [savedAddresses, customerId, persist]);

  const deleteAddress = useCallback(async (addr) => {
    const remaining = savedAddresses.filter(a => a._id !== addr._id);
    const newSelected = selectedAddress?._id === addr._id ? (remaining[0] || null) : selectedAddress;
    const marked = remaining.map(a => ({ ...a, isSelected: a._id === newSelected?._id }));
    setSavedAddresses(marked);
    setSelectedAddress(newSelected);
    persist(marked);
    try {
      if (customerId && addr._id && !addr._id.startsWith('local_')) {
        await customerAPI.removeAddress(customerId, addr._id);
      }
    } catch (e) {}
  }, [savedAddresses, selectedAddress, customerId, persist]);

  const updateAddress = useCallback(async (addrId, streetAddress, city, formData) => {
    const updated = savedAddresses.map(a => {
      if (a._id !== addrId) return a;
      return {
        ...a,
        area: formData?.streetAddress || streetAddress,
        city: formData?.city || city,
        state: formData?.state || a.state,
        postalCode: formData?.zipCode || a.postalCode || a.zipCode,
        lat: formData?.lat || a.lat,
        lng: formData?.lng || a.lng,
      };
    });
    setSavedAddresses(updated);
    const updatedSel = updated.find(a => a._id === addrId);
    if (selectedAddress?._id === addrId) setSelectedAddress(updatedSel);
    persist(updated);
  }, [savedAddresses, selectedAddress, persist]);

  const getDisplayAddress = useCallback(() => {
    if (!selectedAddress) return null;
    const parts = [selectedAddress.area, selectedAddress.city].filter(Boolean);
    return parts.join(', ');
  }, [selectedAddress]);

  return (
    <AddressContext.Provider value={{
      savedAddresses, selectedAddress, loading,
      addAddress, selectAddress, deleteAddress, updateAddress, getDisplayAddress,
    }}>
      {children}
    </AddressContext.Provider>
  );
};
