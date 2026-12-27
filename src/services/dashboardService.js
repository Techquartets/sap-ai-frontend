import apiClient from './apiClient';

export const dashboardService = {
  // Get dashboard data with real-time monitoring
  getDashboardData: async () => {
    try {
      const response = await apiClient.get('/sap/realtime/data/');
      return response.data;
    } catch (error) {
      return {
        status: 'error',
        message: error.message,
      };
    }
  },

  // Stream real-time dashboard updates using Server-Sent Events
  streamRealtimeUpdates: (onData, onError) => {
    const base = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";
    const eventSource = new EventSource(`${base}/sap/realtime/stream/`, {
      withCredentials: true,
    });

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        onData(data);
      } catch (e) {
        console.error('Failed to parse SSE data:', e);
      }
    };

    eventSource.onerror = (error) => {
      console.error('SSE connection error:', error);
      if (onError) onError(error);
      eventSource.close();
    };

    return () => {
      eventSource.close();
    };
  },

  // Get connection status
  getConnectionStatus: async () => {
    try {
      const response = await apiClient.get('/sap/test-sap/');
      return response.data;
    } catch (error) {
      return {
        status: 'error',
        message: error.message,
        connection_status: 'disconnected',
      };
    }
  },
};
