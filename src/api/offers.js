import api, { API_URL } from './axiosInstance';

const buildImageUrl = (path) => {
  if (!path) return null;
  if (path.startsWith('http')) return path;
  return `${API_URL}/images/offers/${path}`;
};

export const transformOffer = (o) => {
  const imageUrl = o.imageUrl || buildImageUrl(o.image) || null;
  return {
    id: o._id,
    title: o.title || '',
    description: o.description || '',
    image: imageUrl,
    imageUrl: imageUrl,
    restaurantId: o.restaurantId?._id || o.restaurantId || '',
    discount: o.discount || 0,
    isActive: o.isActive,
    _raw: o,
  };
};

export const offersAPI = {
  async getActive() {
    try {
      const res = await api.get('/api/offer/active');
      const items = res.data?.data || res.data || [];
      return Array.isArray(items) ? items.map(transformOffer) : [];
    } catch (error) {
      console.error('Error fetching active offers:', error);
      return [];
    }
  },

  async getByRestaurant(restaurantId) {
    try {
      const res = await api.get(`/api/offer/by-restaurant/${restaurantId}`);
      const items = res.data?.data || res.data || [];
      return Array.isArray(items) ? items.map(transformOffer) : [];
    } catch (error) {
      console.error('Error fetching offers by restaurant:', error);
      return [];
    }
  },
};
