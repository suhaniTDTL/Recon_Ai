import api from './axios';

export const auditApi = {
  getLogs: async () => {
    const response = await api.get('/audit/logs');
    return response.data;
  },
  getEvents: async () => {
    const response = await api.get('/audit/events');
    return response.data;
  },
  getUploads: async () => {
    const response = await api.get('/audit/uploads');
    return response.data;
  },
  getAiDecisions: async () => {
    const response = await api.get('/audit/ai-decisions');
    return response.data;
  }
};
