import api, { API_URL } from './axiosInstance';

const buildImageUrl = (path) => {
  if (!path) return null;
  if (path.startsWith('http')) return path;
  return `${API_URL}/${path.replace(/^\//, '')}`;
};

export const transformCustomer = (c) => ({
  id: c._id,
  firstName: c.firstName || '',
  lastName: c.lastName || '',
  email: c.email || '',
  phone: c.mobileNumber || '',
  profileImage: c.imageUrl || buildImageUrl(c.image) || null,
  addresses: c.addresses || [],
  isOnboarded: c.isOnboarded,
  _raw: c,
});

export const customerAPI = {
  async getProfile(customerId) {
    const res = await api.get(`/api/customer/${customerId}`);
    const data = res.data?.data || res.data;
    return transformCustomer(data);
  },

  async updateProfile(customerId, updates) {
    const isFormData = updates instanceof FormData;
    const res = await api.patch(`/api/customer/${customerId}`, updates, {
      headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : {},
    });
    const data = res.data?.data || res.data;
    return transformCustomer(data);
  },

  async addAddress(customerId, address) {
    const res = await api.patch(`/api/customer/${customerId}`, {
      newAddress: address,
    });
    const data = res.data?.data || res.data;
    return transformCustomer(data);
  },

  async removeAddress(customerId, addressId) {
    const res = await api.patch(`/api/customer/${customerId}`, {
      removeAddress: addressId,
    });
    const data = res.data?.data || res.data;
    return transformCustomer(data);
  },

  async selectAddress(customerId, addressId) {
    const res = await api.patch(`/api/customer/select-address/${customerId}/${addressId}`);
    return res.data?.data || res.data;
  },
};
