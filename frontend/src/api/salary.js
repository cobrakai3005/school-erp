import api from './axios';

export const salaryApi = {
  getAll: async (schoolId, params = {}) => {
    const response = await api.get(`/schools/${schoolId}/salaries`, { params });
    return response.data;
  },

  getById: async (schoolId, id) => {
    const response = await api.get(`/schools/${schoolId}/salaries/${id}`);
    return response.data;
  },

  create: async (schoolId, data) => {
    const response = await api.post(`/schools/${schoolId}/salaries`, data);
    return response.data;
  },

  update: async (schoolId, id, data) => {
    const response = await api.put(`/schools/${schoolId}/salaries/${id}`, data);
    return response.data;
  },

  delete: async (schoolId, id) => {
    const response = await api.delete(`/schools/${schoolId}/salaries/${id}`);
    return response.data;
  },

  generatePayslip: async (schoolId, salaryId) => {
    const response = await api.get(`/schools/${schoolId}/salaries/${salaryId}/payslip`);
    return response.data;
  }
};
