import axios from 'axios'

// API service for TravelBharat application
// This is prepared for future API integration

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('authToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    // Handle common errors
    if (error.response?.status === 401) {
      // Unauthorized - clear token and redirect to login
      localStorage.removeItem('authToken')
      window.location.href = '/admin'
    }
    return Promise.reject(error)
  }
)

// API endpoints
export const apiEndpoints = {
  // States
  getStates: () => api.get('/states'),
  getStateById: (id) => api.get(`/states/${id}`),
  
  // Categories
  getCategories: () => api.get('/categories'),
  getCategoryById: (id) => api.get(`/categories/${id}`),
  
  // Tourist Places
  getTouristPlaces: () => api.get('/places'),
  getPlaceById: (id) => api.get(`/places/${id}`),
  getPlacesByState: (stateId) => api.get(`/places?state=${stateId}`),
  getPlacesByCategory: (categoryId) => api.get(`/places?category=${categoryId}`),
  searchPlaces: (query) => api.get(`/places/search?q=${query}`),
  
  // Auth
  login: (credentials) => api.post('/auth/login', credentials),
  logout: () => api.post('/auth/logout'),
  
  // Admin
  addPlace: (placeData) => api.post('/admin/places', placeData),
  updatePlace: (id, placeData) => api.put(`/admin/places/${id}`, placeData),
  deletePlace: (id) => api.delete(`/admin/places/${id}`),
}

export default api
