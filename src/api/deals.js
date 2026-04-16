import api, { API_URL } from './axiosInstance';

const buildImageUrl = (path) => {
  if (!path) return null;
  if (path.startsWith('http')) return path;
  return `${API_URL}/images/deals/${path}`;
};

export const transformDeal = (d) => {
  const imageUrl = d.imageUrl || buildImageUrl(d.image) || null;
  return {
    id: d._id,
    name: d.name || d.title || '',
    description: d.description || '',
    image: imageUrl,
    imageUrl: imageUrl,
    price: d.price || d.dealPrice || 0,
    originalPrice: d.originalPrice || 0,
    discount: d.discount || 0,
    restaurantId: d.restaurantId?._id || d.restaurantId || '',
    isActive: d.isActive,
    items: d.items || [], // For combos
    _raw: d,
  };
};

export const dealsAPI = {
  async getActive() {
    try {
      const res = await api.get('/api/deal/active');
      const items = res.data?.data || res.data || [];
      return Array.isArray(items) ? items.map(transformDeal) : [];
    } catch (error) {
      console.error('Error fetching active deals:', error);
      return [];
    }
  },

  async getByRestaurant(restaurantId) {
    try {
      const res = await api.get(`/api/deal/by-restaurant/${restaurantId}`);
      const items = res.data?.data || res.data || [];
      return Array.isArray(items) ? items.map(transformDeal) : [];
    } catch (error) {
      console.error('Error fetching deals by restaurant:', error);
      return [];
    }
  },
};
