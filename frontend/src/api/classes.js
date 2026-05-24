import api from './axios';

export const classesApi = {
  getAll: async (schoolId, params = {}) => {
    const response = await api.get(`/schools/${schoolId}/classes`, { params });
    return response.data;
  },

  getById: async (schoolId, id) => {
    const response = await api.get(`/schools/${schoolId}/classes/${id}`);
    return response.data;
  },

  create: async (schoolId, data) => {
    const response = await api.post(`/schools/${schoolId}/classes`, data);
    return response.data;
  },

  update: async (schoolId, id, data) => {
    const response = await api.put(`/schools/${schoolId}/classes/${id}`, data);
    return response.data;
  },

  delete: async (schoolId, id) => {
    const response = await api.delete(`/schools/${schoolId}/classes/${id}`);
    return response.data;
  }
};
