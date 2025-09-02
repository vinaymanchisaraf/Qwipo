import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Customers API
export const customersAPI = {
  getAll: (params) => api.get('/customers', { params }),
  getById: (id) => api.get(`/customers/${id}`),
  create: (data) => api.post('/customers', data),
  update: (id, data) => api.put(`/customers/${id}`, data),
  delete: (id) => api.delete(`/customers/${id}`),
};

// Addresses API
export const addressesAPI = {
  getByCustomerId: (customerId) => api.get(`/addresses/customers/${customerId}/addresses`),
  create: (customerId, data) => api.post(`/addresses/customers/${customerId}/addresses`, data),
  update: (addressId, data) => api.put(`/addresses/${addressId}`, data),
  delete: (addressId) => api.delete(`/addresses/${addressId}`),
  search: (field, value) => api.get(`/addresses/search/${field}/${value}`),
};

export default api;