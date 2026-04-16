import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMapPin } from 'react-icons/fi';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const EMPTY_FORM = { streetAddress: '', city: '', state: '', zipCode: '' };
const DEFAULT_LATLNG = [43.65, -79.38];

const backdropVariants = { hidden: { opacity: 0 }, visible: { opacity: 1 } };
const modalVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 25 } },
  exit: { opacity: 0, scale: 0.95, y: 20, transition: { duration: 0.2 } },
};

const reverseGeocode = async (lat, lng) => {
  const res = await fetch(
    `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&addressdetails=1&accept-language=en`
  );
  const data = await res.json();
  if (!data.address) return null;
  const a = data.address;
  const streetParts = [a.house_number, a.road || a.pedestrian || a.footway || a.path || a.street || a.amenity || a.building || a.tourism].filter(Boolean);
  const streetAddress = streetParts.length > 0
    ? streetParts.join(' ')
    : a.neighbourhood || a.suburb || a.quarter || a.village || data.display_name?.split(',')[0] || '';
  return {
    streetAddress,
    city: a.city || a.town || a.village || a.municipality || a.county || a.state_district || '',
    state: a.state || a.region || a.county || '',
    zipCode: a.postcode || '',
  };
};

const forwardGeocode = async (query) => {
  const res = await fetch(
    `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1&addressdetails=1&accept-language=en`
  );
  const data = await res.json();
  if (!data.length) return null;
  return [parseFloat(data[0].lat), parseFloat(data[0].lon)];
};

const STORAGE_KEY = 'userAddressForm';
const getSaved = () => {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null; } catch (e) { return null; }
};

const LocationModal = ({ isOpen, onClose, onSubmit, savedForm, zOverride, clearOnOpen }) => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);
  const fwdTimerRef = useRef(null);
  const dragJustHappened = useRef(false);
  const geocodeInitDone = useRef(false);
  // Stable key: changes only when the actual address content changes
  const formKey = clearOnOpen ? 'add' : [
    savedForm?.streetAddress, savedForm?.city, savedForm?.state, savedForm?.zipCode
  ].join('|');

  const movePinTo = useCallback((latlng) => {
    if (!markerRef.current || !mapInstanceRef.current) return;
    markerRef.current.setLatLng(latlng);
    mapInstanceRef.current.setView(latlng, 15);
  }, []);

  const onMarkerDragEnd = useCallback(async () => {
    if (!markerRef.current) return;
    const { lat, lng } = markerRef.current.getLatLng();
    dragJustHappened.current = true;
    try {
      const fields = await reverseGeocode(lat, lng);
      if (fields) {
        setForm(prev => ({
          ...prev,
          streetAddress: fields.streetAddress || prev.streetAddress,
          city: fields.city || prev.city,
          state: fields.state || prev.state,
          zipCode: fields.zipCode || prev.zipCode,
        }));
      }
    } catch (e) {}
  }, []);

  // Re-initialise form + map every time the modal opens OR savedForm changes while open
  useEffect(() => {
    if (!isOpen) return;

    const initial = clearOnOpen
      ? EMPTY_FORM
      : (savedForm && (savedForm.streetAddress || savedForm.city) ? { ...EMPTY_FORM, ...savedForm } : getSaved() || EMPTY_FORM);

    setForm({ ...EMPTY_FORM, ...initial });
    setErrors({});
    geocodeInitDone.current = false;

    // Determine initial map position
    const initLatlng = (initial?.lat && initial?.lng)
      ? [initial.lat, initial.lng]
      : DEFAULT_LATLNG;
    const initZoom = (initial?.lat && initial?.lng) ? 15 : 11;

    const timer = setTimeout(async () => {
      if (!mapRef.current) return;

      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        markerRef.current = null;
      }

      const map = L.map(mapRef.current).setView(initLatlng, initZoom);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
      }).addTo(map);

      const marker = L.marker(initLatlng, { draggable: true }).addTo(map);
      marker.on('dragend', onMarkerDragEnd);

      mapInstanceRef.current = map;
      markerRef.current = marker;

      // If editing (has address fields but no coords), forward geocode using full address
      if (!initial?.lat && !initial?.lng && !clearOnOpen) {
        const q = initial._geocodeQuery || [initial.streetAddress, initial.city, initial.state, initial.zipCode].filter(Boolean).join(', ');
        if (q) {
          try {
            const latlng = await forwardGeocode(q);
            if (latlng) {
              marker.setLatLng(latlng);
              map.setView(latlng, 15);
            }
          } catch (e) {}
        }
      }

      geocodeInitDone.current = true;
    }, 150);

    return () => {
      clearTimeout(timer);
      clearTimeout(fwdTimerRef.current);
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        markerRef.current = null;
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  // Forward geocode as user types (debounced), skip during initial load
  useEffect(() => {
    if (!isOpen || !geocodeInitDone.current) return;
    if (dragJustHappened.current) { dragJustHappened.current = false; return; }
    const q = [form.streetAddress, form.city, form.state, form.zipCode].filter(Boolean).join(', ');
    if (!q) return;
    clearTimeout(fwdTimerRef.current);
    fwdTimerRef.current = setTimeout(async () => {
      try {
        const latlng = await forwardGeocode(q);
        if (latlng) movePinTo(latlng);
      } catch (e) {}
    }, 900);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.streetAddress, form.city, form.state, form.zipCode]);

  const validate = () => {
    const errs = {};
    if (!form.streetAddress.trim()) errs.streetAddress = 'Street address is required';
    if (!form.city.trim()) errs.city = 'City is required';
    if (!form.state.trim()) errs.state = 'State / Province is required';
    if (!form.zipCode.trim()) errs.zipCode = 'ZIP / Postal code is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const latlng = markerRef.current?.getLatLng();
    const formWithCoords = { ...form, lat: latlng?.lat, lng: latlng?.lng };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(formWithCoords));
    onSubmit(`${form.streetAddress}, ${form.city}`, form.city, formWithCoords);
    setErrors({});
  };

  const inputCls = (err) =>
    `w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm transition-shadow ${err ? 'border-red-400 bg-red-50' : 'border-gray-300'}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4"
          style={{ zIndex: zOverride || 50 }}
          variants={backdropVariants} initial="hidden" animate="visible" exit="hidden"
          onClick={onClose}
        >
          <motion.div
            className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-modal"
            variants={modalVariants} initial="hidden" animate="visible" exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b">
              <h1 className="text-xl font-semibold">{clearOnOpen ? 'Add Delivery Address' : 'Edit Address'}</h1>
            </div>

            <div className="relative bg-gray-100 mx-4 mt-4 rounded-lg overflow-hidden" style={{ height: '220px' }}>
              <div ref={mapRef} style={{ width: '100%', height: '100%' }} />
              {!form.streetAddress && !form.city && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-center">
                    <FiMapPin className="w-8 h-8 text-primary mx-auto mb-1" />
                    <p className="text-gray-500 text-sm">Enter your address to see the map</p>
                  </div>
                </div>
              )}
            </div>

            <div className="p-4">
              <form onSubmit={handleSubmit} className="space-y-3" noValidate>
                <div>
                  <input type="text" placeholder="Street Address *" value={form.streetAddress}
                    onChange={(e) => handleChange('streetAddress', e.target.value)}
                    className={inputCls(errors.streetAddress)} />
                  {errors.streetAddress && <p className="text-red-500 text-xs mt-1">{errors.streetAddress}</p>}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <input type="text" placeholder="City *" value={form.city}
                      onChange={(e) => handleChange('city', e.target.value)}
                      className={inputCls(errors.city)} />
                    {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                  </div>
                  <div>
                    <input type="text" placeholder="State / Province *" value={form.state}
                      onChange={(e) => handleChange('state', e.target.value)}
                      className={inputCls(errors.state)} />
                    {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state}</p>}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <input type="text" placeholder="ZIP / Postal Code *" value={form.zipCode}
                      onChange={(e) => handleChange('zipCode', e.target.value)}
                      className={inputCls(errors.zipCode)} />
                    {errors.zipCode && <p className="text-red-500 text-xs mt-1">{errors.zipCode}</p>}
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary text-white py-3 rounded-lg font-semibold mt-2 shadow-button"
                >
                  Save & Continue
                </button>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LocationModal;
