import api from './axios';

export const uploadApi = {
  uploadStatement: async (formData, onUploadProgress) => {
    const response = await api.post('/upload/statement', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress,
    });
    return response.data;
  },
  getUploadHistory: async () => {
    const response = await api.get('/upload/history');
    return response.data;
  },
  getUploadById: async (id) => {
    const response = await api.get(`/upload/${id}`);
    return response.data;
  },
  deleteUpload: async (id) => {
    const response = await api.delete(`/upload/${id}`);
    return response.data;
  }
};
