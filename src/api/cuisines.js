import api, { API_URL } from './axiosInstance';
import { transformRestaurant, transformMenuItem } from './restaurants';

const buildImageUrl = (path) => {
  if (!path) return null;
  if (path.startsWith('http')) return path;
  return `${API_URL}/${path.replace(/^\//, '')}`;
};

export const transformCuisine = (c) => ({
  id: c._id,
  name: c.name || '',
  description: c.description || `Explore dishes from ${c.name}`,
  image: c.imageUrl || buildImageUrl(c.image) || '',
  imageUrl: c.imageUrl || buildImageUrl(c.image) || '',
  _raw: c,
});

export const cuisinesAPI = {
  async getAll() {
    const res = await api.get('/api/restaurant/cuisines');
    const items = res.data?.data || res.data || [];
    return Array.isArray(items) ? items.map(transformCuisine) : [];
  },

  async getRestaurantsByCuisine(cuisineId) {
    const res = await api.get(`/api/restaurant/restaurants-by-cuisine/${cuisineId}`);
    const items = res.data?.data || res.data || [];
    return Array.isArray(items) ? items.map(transformRestaurant) : [];
  },

  async getMenuItemsByCuisine(cuisineId) {
    const res = await api.get(`/api/restaurant/menu-items-by-cuisine/${cuisineId}`);
    const items = res.data?.data || res.data || [];
    return Array.isArray(items) ? items.map(transformMenuItem) : [];
  },
};
