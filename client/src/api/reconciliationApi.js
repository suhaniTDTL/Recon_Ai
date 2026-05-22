import api from './axios';

export const reconciliationApi = {
  getSummary: async () => {
    const response = await api.get('/reconciliation/summary');
    return response.data;
  },
  getPipeline: async () => {
    const response = await api.get('/reconciliation/pipeline');
    return response.data;
  },
  runReconciliation: async (data) => {
    const response = await api.post('/reconciliation/run', data);
    return response.data;
  },
  getExceptions: async () => {
    const response = await api.get('/reconciliation/exceptions');
    return response.data;
  }
};
