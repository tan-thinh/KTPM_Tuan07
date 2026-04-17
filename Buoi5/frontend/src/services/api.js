import axios from 'axios';

// Base URLs cho từng service — thay đổi khi deploy LAN
const USER_SERVICE = import.meta.env.VITE_USER_SERVICE_URL || 'http://localhost:8081/api';
const FOOD_SERVICE = import.meta.env.VITE_FOOD_SERVICE_URL || 'http://localhost:8082/api';
const ORDER_SERVICE = import.meta.env.VITE_ORDER_SERVICE_URL || 'http://localhost:8083/api';
const PAYMENT_SERVICE = import.meta.env.VITE_PAYMENT_SERVICE_URL || 'http://localhost:8084/api';

// ============== USER SERVICE ==============

export const registerUser = async (userData) => {
  const res = await axios.post(`${USER_SERVICE}/register`, userData);
  return res.data;
};

export const loginUser = async (credentials) => {
  const res = await axios.post(`${USER_SERVICE}/login`, credentials);
  return res.data;
};

export const getUsers = async () => {
  const res = await axios.get(`${USER_SERVICE}/users`);
  return res.data;
};

export const getUserById = async (id) => {
  const res = await axios.get(`${USER_SERVICE}/users/${id}`);
  return res.data;
};

// ============== FOOD SERVICE ==============

export const getFoods = async () => {
  const res = await axios.get(`${FOOD_SERVICE}/foods`);
  return res.data;
};

export const getFoodById = async (id) => {
  const res = await axios.get(`${FOOD_SERVICE}/foods/${id}`);
  return res.data;
};

export const createFood = async (foodData) => {
  const res = await axios.post(`${FOOD_SERVICE}/foods`, foodData);
  return res.data;
};

export const updateFood = async (id, foodData) => {
  const res = await axios.put(`${FOOD_SERVICE}/foods/${id}`, foodData);
  return res.data;
};

export const deleteFood = async (id) => {
  const res = await axios.delete(`${FOOD_SERVICE}/foods/${id}`);
  return res.data;
};

// ============== ORDER SERVICE ==============

export const createOrder = async (orderData) => {
  const res = await axios.post(`${ORDER_SERVICE}/orders`, orderData);
  return res.data;
};

export const getOrders = async () => {
  const res = await axios.get(`${ORDER_SERVICE}/orders`);
  return res.data;
};

export const getOrderById = async (id) => {
  const res = await axios.get(`${ORDER_SERVICE}/orders/${id}`);
  return res.data;
};

export const updateOrderStatus = async (id, status) => {
  const res = await axios.put(`${ORDER_SERVICE}/orders/${id}/status`, { status });
  return res.data;
};

// ============== PAYMENT SERVICE ==============

export const createPayment = async (paymentData) => {
  const res = await axios.post(`${PAYMENT_SERVICE}/payments`, paymentData);
  return res.data;
};

export const getPayments = async () => {
  const res = await axios.get(`${PAYMENT_SERVICE}/payments`);
  return res.data;
};

export const getNotifications = async () => {
  const res = await axios.get(`${PAYMENT_SERVICE}/notifications`);
  return res.data;
};
