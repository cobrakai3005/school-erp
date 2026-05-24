import api from './axios';

export const studentsApi = {
  getAll: async (schoolId, params = {}) => {
    const response = await api.get(`/schools/${schoolId}/students`, { params });
    return response.data;
  },

  getById: async (schoolId, id) => {
    const response = await api.get(`/schools/${schoolId}/students/${id}`);
    return response.data;
  },

  create: async (schoolId, data) => {
    const response = await api.post(`/schools/${schoolId}/students`, data);
    return response.data;
  },

  update: async (schoolId, id, data) => {
    const response = await api.put(`/schools/${schoolId}/students/${id}`, data);
    return response.data;
  },

  delete: async (schoolId, id) => {
    const response = await api.delete(`/schools/${schoolId}/students/${id}`);
    return response.data;
  },

  getByClass: async (schoolId, classId) => {
    const response = await api.get(`/schools/${schoolId}/students/class/${classId}`);
    return response.data;
  },

  getFeeDues: async (schoolId, studentId) => {
    const response = await api.get(`/schools/${schoolId}/students/${studentId}/fees`);
    return response.data;
  }
};
