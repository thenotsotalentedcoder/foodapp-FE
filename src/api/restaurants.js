import api, { API_URL } from './axiosInstance';

const buildImageUrl = (path) => {
  if (!path) return null;
  if (path.startsWith('http')) return path;
  return `${API_URL}/images/restaurants/${path}`;
};

export const transformRestaurant = (r) => {
  const imageUrl = r.imageUrl || buildImageUrl(r.image) || null;

  let cuisineDisplay = '';
  if (Array.isArray(r.cuisines)) {
    cuisineDisplay = r.cuisines
      .map((c) => {
        if (typeof c === 'object' && c !== null && c.name) return c.name;
        return null;
      })
      .filter(Boolean)
      .join(', ');
  }

  let countryDisplay = '';
  if (Array.isArray(r.countries)) {
    countryDisplay = r.countries
      .map((c) => {
        if (typeof c === 'object' && c !== null && c.name) return c.name;
        return null;
      })
      .filter(Boolean)
      .join(', ');
  }

  const deliveryTime = typeof r.estimatedDeliveryTime === 'number'
    ? `${r.estimatedDeliveryTime} min`
    : r.estimatedDeliveryTime || '30 min';

  return {
    id: r._id,
    name: r.businessName || r.name || '',
    image: imageUrl,
    imageUrl: imageUrl,
    rating: r.averageRating || 0,
    deliveryTime,
    deliveryFee: r.deliveryCharges || 0,
    cuisine: cuisineDisplay,
    country: countryDisplay,
    distance: '',
    categories: [],
    businessLocation: r.businessLocation || {},
    operatingHours: r.operatingHours || {},
    isActive: r.isActive,
    _raw: r,
  };
};

export const transformMenuItem = (item) => {
  let imageUrl = null;
  if (item.imageUrls && item.imageUrls.length > 0) {
    imageUrl = item.imageUrls[0];
  } else if (item.image) {
    const img = Array.isArray(item.image) ? item.image[0] : item.image;
    if (img) {
      imageUrl = img.startsWith('http') ? img : `${API_URL}/images/menuItems/${img}`;
    }
  }

  return {
    id: item._id,
    name: item.name || '',
    description: item.description || '',
    price: item.discountedPrice ?? item.price ?? 0,
    originalPrice: item.price ?? 0,
    discount: item.discount || 0,
    image: imageUrl,
    imageUrl: imageUrl,
    category: typeof item.cuisineId === 'object' ? item.cuisineId?.name : (item.category || 'Menu'),
    isAvailable: item.isAvailable !== false,
    quantity: item.quantity,
    restaurantId: item.restaurantId?._id || item.restaurantId || '',
    _raw: item,
  };
};

export const restaurantsAPI = {
  async getAll() {
    const res = await api.get('/api/customer/restaurants');
    const items = res.data?.data || res.data || [];
    return Array.isArray(items) ? items.map(transformRestaurant) : [];
  },

  async getById(id) {
    const res = await api.get(`/api/restaurant/by-id/${id}`);
    const data = res.data?.data || res.data;
    return transformRestaurant(data);
  },

  async getMenu(restaurantId) {
    const res = await api.get(`/api/customer/restaurant-menu/${restaurantId}`);
    const items = res.data?.data || res.data || [];
    return Array.isArray(items) ? items.map(transformMenuItem) : [];
  },

  async getTopRated() {
    const res = await api.get('/api/restaurant/top-rated');
    const items = res.data?.data || res.data || [];
    return Array.isArray(items) ? items.map(transformRestaurant) : [];
  },

  async getOneDollarItems() {
    const res = await api.get('/api/restaurant/one-dollar-items');
    const items = res.data?.data || res.data || [];
    return items;
  },

  async getOneDollarItemsByRestaurant(restaurantId) {
    const res = await api.get(`/api/restaurant/one-dollar-items/${restaurantId}`);
    const items = res.data?.data || res.data || [];
    return Array.isArray(items) ? items.map(transformMenuItem) : [];
  },

  async getDeliveryCharges() {
    const res = await api.get('/api/restaurant/delivery-charges');
    return res.data?.data || res.data;
  },
};
