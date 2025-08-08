import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getProducts = async () => {
  const response = await apiClient.get('/products');
  return response.data;
};

export const getProductById = async (id: number) => {
  const response = await apiClient.get(`products/${id}`);
  return response.data;
};

export const updateProduct = async (id: number, data: unknown) => {
  const response = await apiClient.patch(`products/${id}`, data);
  return response.data;
};