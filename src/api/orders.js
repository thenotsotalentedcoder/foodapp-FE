import api from './axiosInstance';

export const transformOrder = (o) => ({
  id: o._id || o.orderId,
  restaurant: o.restaurantName || o.restaurant?.businessName || '',
  restaurantId: o.restaurantId || o.restaurant?._id || '',
  items: o.orderItems || o.items || [],
  deals: o.orderDeals || o.deals || [],
  total: o.totalAmount || 0,
  subtotal: o.subtotal || 0,
  deliveryFee: o.deliveryFee || 0,
  taxAmount: o.taxAmount || 0,
  status: o.status || '',
  paymentMethod: o.paymentMethod || '',
  paymentStatus: o.paymentStatus || '',
  deliveryAddress: o.deliveryAddress || '',
  scheduledDate: o.scheduledDate || null,
  scheduledTime: o.scheduledTime || null,
  estimatedDeliveryTime: o.estimatedDeliveryTime || '',
  createdAt: o.createdAt || '',
  rider: o.rider || null,
  _raw: o,
});

export const ordersAPI = {
  async placeOrder({ customer, restaurant, items, deals, paymentMethod, addressId, scheduledDate, scheduledTime }) {
    const res = await api.post('/api/order/place', {
      customer,
      restaurant,
      items,
      deals,
      paymentMethod,
      addressId,
      scheduledDate,
      scheduledTime,
    });
    return res.data;
  },

  async placeScheduledOrders({ customer, restaurant, paymentMethod, addressId, schedules }) {
    const res = await api.post('/api/order/schedule', {
      customer,
      restaurant,
      paymentMethod,
      addressId,
      schedules,
    });
    return res.data;
  },

  async getMyOrders() {
    const res = await api.get('/api/order/my-orders');
    const items = res.data?.data || res.data || [];
    return Array.isArray(items) ? items.map(transformOrder) : [];
  },

  async getByStatus(status) {
    const res = await api.get(`/api/order/my-orders/by-status/${status}`);
    const items = res.data?.data || res.data || [];
    return Array.isArray(items) ? items.map(transformOrder) : [];
  },

  async getOrderById(orderId) {
    const res = await api.get(`/api/order/${orderId}`);
    const data = res.data?.data || res.data;
    return transformOrder(data);
  },

  async cancelOrder(orderId) {
    const res = await api.put(`/api/order/cancel-by-user/${orderId}`);
    return res.data;
  },

  async getScheduledOrders() {
    const res = await api.get('/api/order/scheduled-orders');
    const items = res.data?.scheduledOrders || res.data?.data || res.data || [];
    return Array.isArray(items) ? items.map(transformOrder) : [];
  },
};
