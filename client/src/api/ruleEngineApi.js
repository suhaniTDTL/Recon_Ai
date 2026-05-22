import api from './axios';

export const ruleEngineApi = {
  getRules: async () => {
    const response = await api.get('/rules');
    return response.data;
  },
  createRule: async (ruleData) => {
    const response = await api.post('/rules', ruleData);
    return response.data;
  },
  updateRule: async (id, ruleData) => {
    const response = await api.put(`/rules/${id}`, ruleData);
    return response.data;
  },
  deleteRule: async (id) => {
    const response = await api.delete(`/rules/${id}`);
    return response.data;
  }
};
