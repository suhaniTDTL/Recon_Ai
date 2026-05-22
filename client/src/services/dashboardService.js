import { dashboardApi } from '../api/dashboardApi';

export const dashboardService = {
  getSummary: async () => {
    return await dashboardApi.getDashboardSummary();
  },
  getCombinedDashboardData: async () => {
    const [summary, systemSummary] = await Promise.all([
      dashboardApi.getDashboardSummary(),
      dashboardApi.getSystemSummary()
    ]);
    return {
      ...summary,
      ...systemSummary
    };
  }
};
