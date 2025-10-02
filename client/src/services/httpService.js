// src/services/httpService.js
import axios from 'axios';

const BASE_URL = 'http://localhost:3000'; // כתובת השרת

const http = {
  get: async (endpoint) => {
    try {
      const response = await axios.get(`${BASE_URL}${endpoint}`);
      return response.data;
    } catch (error) {
      console.error('שגיאה בבקשת GET:', error.message);
      throw error;
    }
  },

  post: async (endpoint, data) => {
    try {
      const response = await axios.post(`${BASE_URL}${endpoint}`, data);
      return response.data;
    } catch (error) {
      console.error('שגיאה בבקשת POST:', error.message);
      throw error;
    }
  },
};

export default http;
