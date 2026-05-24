import api from './axios';

export const libraryApi = {
  getBooks: async (schoolId, params = {}) => {
    const response = await api.get(`/schools/${schoolId}/library/books`, { params });
    return response.data;
  },

  getBookById: async (schoolId, id) => {
    const response = await api.get(`/schools/${schoolId}/library/books/${id}`);
    return response.data;
  },

  createBook: async (schoolId, data) => {
    const response = await api.post(`/schools/${schoolId}/library/books`, data);
    return response.data;
  },

  updateBook: async (schoolId, id, data) => {
    const response = await api.put(`/schools/${schoolId}/library/books/${id}`, data);
    return response.data;
  },

  deleteBook: async (schoolId, id) => {
    const response = await api.delete(`/schools/${schoolId}/library/books/${id}`);
    return response.data;
  },

  getIssues: async (schoolId, params = {}) => {
    const response = await api.get(`/schools/${schoolId}/library/issues`, { params });
    return response.data;
  },

  issueBook: async (schoolId, data) => {
    const response = await api.post(`/schools/${schoolId}/library/issues`, data);
    return response.data;
  },

  returnBook: async (schoolId, issueId) => {
    const response = await api.put(`/schools/${schoolId}/library/issues/${issueId}/return`);
    return response.data;
  }
};
