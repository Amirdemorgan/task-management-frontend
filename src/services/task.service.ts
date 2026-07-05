import api from './api';

export const taskService = {
  getAll: async () => {
    const res = await api.get('/tasks');
    return res.data.data?.data || res.data.data || res.data;
  },

  create: async (data: { title: string; description?: string }) => {
    const res = await api.post('/tasks', data);
    return res.data;
  },

  update: async (id: number, data: any) => {
    const res = await api.patch(`/tasks/${id}`, data);
    return res.data;
  },

  delete: async (id: number) => {
    const res = await api.delete(`/tasks/${id}`);
    return res.data;
  },
};