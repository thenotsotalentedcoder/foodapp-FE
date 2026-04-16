import React, { useState, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiX, FiEdit2, FiTrash2, FiPlus, FiMapPin, FiCheck } from 'react-icons/fi';
import { useAddress } from '../../context/AddressContext';
import LocationModal from './LocationModal';

const AddressManagerModal = ({ isOpen, onClose, anchorRef }) => {
  const { savedAddresses, selectedAddress, addAddress, selectAddress, deleteAddress, updateAddress, loading } = useAddress();
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [editSavedForm, setEditSavedForm] = useState(null);
  const [dropdownPos, setDropdownPos] = useState({ top: 90, left: 0 });

  // Calculate dropdown position from anchor button
  useEffect(() => {
    if (isOpen && anchorRef?.current) {
      const rect = anchorRef.current.getBoundingClientRect();
      setDropdownPos({
        top: rect.bottom + 8,
        left: rect.left,
      });
    }
  }, [isOpen, anchorRef]);

  const handleAddNew = (streetAddress, city, formData) => {
    addAddress(streetAddress, city, formData);
    setShowLocationModal(false);
    setEditingAddress(null);
    onClose();
  };

  const handleEdit = (streetAddress, city, formData) => {
    if (editingAddress) {
      updateAddress(editingAddress._id, streetAddress, city, formData);
      if (selectedAddress?._id === editingAddress._id) {
        selectAddress({
          ...editingAddress,
          area: formData?.streetAddress || streetAddress,
          city: formData?.city || city,
          state: formData?.state || editingAddress.state,
          postalCode: formData?.zipCode || editingAddress.postalCode,
          lat: formData?.lat || editingAddress.lat,
          lng: formData?.lng || editingAddress.lng,
        });
      }
    }
    setEditingAddress(null);
    setEditSavedForm(null);
    setShowLocationModal(false);
    onClose();
  };

  const handleSelect = (addr) => {
    selectAddress(addr);
    onClose();
  };

  const openEdit = (addr) => {
    const streetAddress = addr.area || [addr.houseNumber, addr.streetAddress].filter(Boolean).join(' ') || '';
    const form = {
      streetAddress,
      city: addr.city || '',
      state: addr.state || '',
      zipCode: addr.postalCode || addr.zipCode || '',
      lat: addr.lat || addr.latitude || null,
      lng: addr.lng || addr.longitude || null,
      _geocodeQuery: [addr.area, addr.city, addr.state, addr.postalCode || addr.zipCode].filter(Boolean).join(', '),
    };
    setEditingAddress(addr);
    setEditSavedForm(form);
    setShowLocationModal(true);
  };

  const openAddNew = () => {
    setEditingAddress(null);
    setEditSavedForm(null);
    setShowLocationModal(true);
  };

  const closeLocationModal = () => {
    setShowLocationModal(false);
    setEditingAddress(null);
    setEditSavedForm(null);
  };

  return ReactDOM.createPortal(
    <>
      {/* Address list dropdown — hidden when LocationModal is open */}
      <AnimatePresence>
        {isOpen && !showLocationModal && (
          <>
            <motion.div
              className="fixed inset-0 z-[200]"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={onClose}
            />
            <motion.div
              className="fixed z-[210] bg-white rounded-2xl shadow-2xl w-80"
              style={{
                top: dropdownPos.top,
                left: dropdownPos.left,
                maxHeight: 'calc(100vh - 120px)',
                display: 'flex',
                flexDirection: 'column',
              }}
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              onClick={e => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                <h2 className="text-base font-bold text-gray-900">Saved Addresses</h2>
                <button onClick={onClose} className="w-7 h-7 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors">
                  <FiX className="w-4 h-4 text-gray-500" />
                </button>
              </div>

              {/* Address list */}
              <div className="flex-1 overflow-y-auto px-3 py-2 space-y-2">
                {loading ? (
                  <div className="flex items-center justify-center py-6">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary" />
                  </div>
                ) : savedAddresses.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-8 text-center">
                    <FiMapPin className="w-8 h-8 text-gray-300 mb-2" />
                    <p className="text-gray-500 text-sm">No saved addresses yet.</p>
                  </div>
                ) : (
                  savedAddresses.map((addr) => {
                    const isSelected = selectedAddress?._id === addr._id;
                    const display = [addr.area, addr.city].filter(Boolean).join(', ');
                    return (
                      <div
                        key={addr._id}
                        className={`flex items-start gap-2.5 p-2.5 rounded-xl border-2 transition-colors cursor-pointer ${isSelected ? 'border-primary bg-pink-50' : 'border-gray-100 hover:border-gray-200 bg-white'}`}
                        onClick={() => handleSelect(addr)}
                      >
                        <div className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${isSelected ? 'border-primary bg-primary' : 'border-gray-300'}`}>
                          {isSelected && <FiCheck className="w-2.5 h-2.5 text-white" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-gray-800 truncate">{display || 'Address'}</p>
                          {(addr.city || addr.state) && (
                            <p className="text-xs text-gray-500 mt-0.5 truncate">
                              {[addr.city, addr.state, addr.zipCode].filter(Boolean).join(', ')}
                            </p>
                          )}
                        </div>
                        <div className="flex items-center gap-0.5 flex-shrink-0" onClick={e => e.stopPropagation()}>
                          <button
                            onClick={() => openEdit(addr)}
                            className="w-6 h-6 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
                          >
                            <FiEdit2 className="w-3 h-3 text-gray-500" />
                          </button>
                          <button
                            onClick={() => deleteAddress(addr)}
                            className="w-6 h-6 rounded-full hover:bg-red-50 flex items-center justify-center transition-colors"
                          >
                            <FiTrash2 className="w-3 h-3 text-red-400" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Add new address */}
              <div className="px-3 py-3 border-t border-gray-100">
                <button
                  onClick={openAddNew}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border-2 border-dashed border-primary text-primary font-semibold text-sm hover:bg-pink-50 transition-colors"
                >
                  <FiPlus className="w-4 h-4" />
                  Add New Address
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* LocationModal — z-index above everything, address list is hidden while this is open */}
      {showLocationModal && (
        <LocationModal
          isOpen={showLocationModal}
          onClose={closeLocationModal}
          onSubmit={editingAddress ? handleEdit : handleAddNew}
          savedForm={editSavedForm}
          zOverride={300}
          clearOnOpen={!editingAddress}
        />
      )}
    </>,
    document.body
  );
};

export default AddressManagerModal;
