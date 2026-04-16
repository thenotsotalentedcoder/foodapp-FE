import api from './axiosInstance';

export const complaintsAPI = {
  async submitAppComplaint({ title, description, image }) {
    if (image) {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('image', image);
      const res = await api.post('/api/app-complaint', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return res.data;
    }
    const res = await api.post('/api/app-complaint', { title, description });
    return res.data;
  },
};
