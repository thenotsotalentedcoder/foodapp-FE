import api, { API_URL } from './axiosInstance';
import { transformRestaurant, transformMenuItem } from './restaurants';

const buildImageUrl = (path) => {
  if (!path) return null;
  if (path.startsWith('http')) return path;
  return `${API_URL}/${path.replace(/^\//, '')}`;
};

export const transformCountry = (c) => ({
  id: c._id,
  name: c.name || '',
  description: c.description || `Explore dishes from ${c.name}`,
  flag: c.flagUrl || c.imageUrl || buildImageUrl(c.image) || '',
  image: c.imageUrl || buildImageUrl(c.image) || '',
  countryCode: c.countryCode || '',
  cuisineName: c.cuisineName || '',
  _raw: c,
});

export const countriesAPI = {
  async getAll() {
    const res = await api.get('/api/restaurant/countries');
    const items = res.data?.data || res.data || [];
    return Array.isArray(items) ? items.map(transformCountry) : [];
  },

  async getRestaurantsByCountry(countryId) {
    const res = await api.get(`/api/restaurant/restaurants-by-country/${countryId}`);
    const items = res.data?.data || res.data || [];
    return Array.isArray(items) ? items.map(transformRestaurant) : [];
  },

  async getMenuItemsByCountry(countryId) {
    const res = await api.get(`/api/restaurant/menu-items-by-country/${countryId}`);
    const items = res.data?.data || res.data || [];
    return Array.isArray(items) ? items.map(transformMenuItem) : [];
  },
};
