import axios from 'axios';

const API_BASE = '/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// Public API calls
export const getProfile = () => api.get('/profile');
export const getSkills = () => api.get('/skills');
export const getProjects = () => api.get('/projects');
export const getEducation = () => api.get('/education');
export const getExperience = () => api.get('/experience');
export const getAchievements = () => api.get('/achievements');
export const submitContact = (data) => api.post('/contact', data);

export default api;
