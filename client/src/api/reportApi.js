import api from './axios';

export const reportApi = {
  getReports: async () => {
    const response = await api.get('/reports');
    return response.data;
  },
  generateReport: async (reportData) => {
    const response = await api.post('/reports/generate', reportData);
    return response.data;
  },
  downloadReport: async (id) => {
    const response = await api.get(`/reports/${id}/download`, {
      responseType: 'blob'
    });
    return response.data;
  }
};
