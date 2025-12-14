import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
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

// Auth API
export const authAPI = {
  signup: (userData) => api.post('/auth/signup', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getMe: () => api.get('/auth/me')
};

// User API
export const userAPI = {
  getProfile: (userId) => api.get(`/users/${userId}`),
  followUser: (userId) => api.post(`/users/follow/${userId}`),
  unfollowUser: (userId) => api.post(`/users/unfollow/${userId}`),
  searchUsers: (query) => api.get(`/users/search/${query}`)
};

// Post API
export const postAPI = {
  createPost: (postData) => api.post('/posts', postData),
  getPost: (postId) => api.get(`/posts/${postId}`),
  deletePost: (postId) => api.delete(`/posts/${postId}`),
  likePost: (postId) => api.post(`/posts/${postId}/like`),
  unlikePost: (postId) => api.post(`/posts/${postId}/unlike`),
  addComment: (postId, commentText) => api.post(`/posts/${postId}/comment`, { commentText }),
  getUserPosts: (userId) => api.get(`/posts/user/${userId}`)
};

// Feed API
export const feedAPI = {
  getFeed: () => api.get('/feed'),
  getExploreFeed: () => api.get('/feed/explore')
};

export default api;
