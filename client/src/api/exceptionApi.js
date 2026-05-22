import api from './axios';

export const exceptionApi = {
  getExceptions: async () => {
    const response = await api.get('/exceptions');
    return response.data;
  },
  resolveException: async (id, resolutionData) => {
    const response = await api.post(`/exceptions/${id}/resolve`, resolutionData);
    return response.data;
  },
  getExceptionDetails: async (id) => {
    const response = await api.get(`/exceptions/${id}`);
    return response.data;
  }
};
