import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3004/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const interviewAPI = {
  startInterview: async (data) => {
    const response = await api.post('/interview/start', data);
    return response.data;
  },

  submitAnswer: async (data) => {
    const response = await api.post('/interview/answer', data);
    return response.data;
  },

  getSession: async (sessionId) => {
    const response = await api.get(`/interview/session/${sessionId}`);
    return response.data;
  }
};

export const knowledgeAPI = {
  getQuestions: async (params = {}) => {
    const response = await api.get('/knowledge/questions', { params });
    return response.data;
  },

  getCategories: async () => {
    const response = await api.get('/knowledge/questions/categories');
    return response.data;
  },

  getRandomQuestion: async (category = null) => {
    const params = category ? { category } : {};
    const response = await api.get('/knowledge/questions/random', { params });
    return response.data;
  },

  getQuestionById: async (id) => {
    const response = await api.get(`/knowledge/questions/${id}`);
    return response.data;
  },

  reloadKnowledgeBase: async () => {
    const response = await api.post('/knowledge/reload');
    return response.data;
  }
};

export default api;
