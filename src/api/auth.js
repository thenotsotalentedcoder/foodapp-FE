import api from './axiosInstance';

export const authAPI = {
  async login(email, password) {
    const res = await api.post('/api/auth/login', { email, password, role: 'customer' });
    return res.data;
  },

  async signup({ firstName, lastName, email, password }) {
    const res = await api.post('/api/auth/signup', {
      firstName,
      lastName,
      email,
      password,
      role: 'customer',
    });
    return res.data;
  },

  async verifyOTP(email, otp) {
    const res = await api.post('/api/auth/signup-verification', { email, otp });
    return res.data;
  },

  async resendOTP(email) {
    const res = await api.post('/api/auth/reset-password-otp', { email });
    return res.data;
  },

  async resetPassword(email, otp, newPassword) {
    const res = await api.post('/api/auth/reset-password', { email, otp, newPassword });
    return res.data;
  },

  async getVerificationStatus() {
    const res = await api.get('/api/auth/verification-status');
    return res.data;
  },
};
