import api from './axios';

export const teachersApi = {
  getAll: async (schoolId, params = {}) => {
    const response = await api.get(`/schools/${schoolId}/teachers`, { params });
    return response.data;
  },

  getById: async (schoolId, id) => {
    const response = await api.get(`/schools/${schoolId}/teachers/${id}`);
    return response.data;
  },

  create: async (schoolId, data) => {
    const response = await api.post(`/schools/${schoolId}/teachers`, data);
    return response.data;
  },

  update: async (schoolId, id, data) => {
    const response = await api.put(`/schools/${schoolId}/teachers/${id}`, data);
    return response.data;
  },

  delete: async (schoolId, id) => {
    const response = await api.delete(`/schools/${schoolId}/teachers/${id}`);
    return response.data;
  }
};
