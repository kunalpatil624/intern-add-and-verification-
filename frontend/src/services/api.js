import axios from 'axios';

const BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:5000';
const API_BASE_URL = `${BASE_URL}/api`;

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to add the auth token to every request
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Auth APIs
export const login = (credentials) => api.post('/auth/login', credentials);
export const getMe = () => api.get('/auth/me');

// Intern APIs
export const getInterns = (params) => api.get('/interns', { params });
export const getInternById = (id) => api.get(`/interns/${id}`);

export const createIntern = (data) => {
    const formData = new FormData();
    Object.keys(data).forEach(key => {
        if (data[key] !== undefined && data[key] !== null) {
            formData.append(key, data[key]);
        }
    });
    return api.post('/interns', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });
};

export const updateIntern = (id, data) => {
    const formData = new FormData();
    Object.keys(data).forEach(key => {
        if (data[key] !== undefined && data[key] !== null) {
            formData.append(key, data[key]);
        }
    });
    return api.put(`/interns/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });
};

export const deleteIntern = (id) => api.delete(`/interns/${id}`);

export const uploadCertificate = (id, file) => {
    const formData = new FormData();
    formData.append('certificate', file);
    return api.post(`/interns/${id}/certificate`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });
};

export const generateCertificate = (id) => api.post(`/interns/${id}/generate-certificate`);

export const generateOfferLetter = (id) => api.post(`/interns/${id}/generate-offer-letter`);

export const generateRecommendationLetter = (id) => api.post(`/interns/${id}/generate-recommendation-letter`);

export const getDashboardStats = () => api.get('/interns/stats/dashboard');

// Public APIs
export const getVerifiedInterns = () => api.get('/interns/public/verified');
export const verifyIntern = (registerId) => api.get(`/interns/public/verify/${registerId}`);

export { BASE_URL };
export default api;

