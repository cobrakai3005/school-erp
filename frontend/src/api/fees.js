import api from './axios';

export const feesApi = {
  getStructures: async (schoolId, params = {}) => {
    const response = await api.get(`/schools/${schoolId}/fees/structures`, { params });
    return response.data;
  },

  createStructure: async (schoolId, data) => {
    const response = await api.post(`/schools/${schoolId}/fees/structures`, data);
    return response.data;
  },

  updateStructure: async (schoolId, id, data) => {
    const response = await api.put(`/schools/${schoolId}/fees/structures/${id}`, data);
    return response.data;
  },

  deleteStructure: async (schoolId, id) => {
    const response = await api.delete(`/schools/${schoolId}/fees/structures/${id}`);
    return response.data;
  },

  getPayments: async (schoolId, params = {}) => {
    const response = await api.get(`/schools/${schoolId}/fees/payments`, { params });
    return response.data;
  },

  createPayment: async (schoolId, data) => {
    const response = await api.post(`/schools/${schoolId}/fees/payments`, data);
    return response.data;
  },

  getStudentFees: async (schoolId, studentId) => {
    const response = await api.get(`/schools/${schoolId}/fees/student/${studentId}`);
    return response.data;
  }
};
