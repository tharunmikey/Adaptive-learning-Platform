import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'
const AI_SERVICE_URL = import.meta.env.VITE_AI_URL || 'http://127.0.0.1:8000'

// Spring Boot Backend Axios Client
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('alp_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('alp_token')
      localStorage.removeItem('alp_user')
    }
    return Promise.reject(error)
  }
)

// AI & RAG Service Axios Client
const aiApi = axios.create({
  baseURL: AI_SERVICE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// --- Spring Boot APIs ---
export const getHealth = async () => api.get('/health')
export const login = async (credentials) => api.post('/auth/login', credentials)
export const register = async (data) => api.post('/auth/register', data)
export const getDashboard = async (studentId) => api.get(`/dashboard/students/${studentId}`)
export const getAnalytics = async () => api.get('/analytics/overview')
export const getStudentPerformance = async (studentId) => api.get(`/analytics/students/${studentId}`)
export const getAssessments = async () => api.get('/assessments')
export const getStudentAssessmentResults = async (studentId) => api.get(`/assessments/student/${studentId}/results`)
export const getCourses = async () => api.get('/courses')
export const getStudents = async () => api.get('/students')
export const getTeachers = async () => api.get('/teachers')
export const getRecommendations = async (studentId) => api.get(`/recommendations/student/${studentId}`)

// --- AI & Deep Learning APIs ---
export const predictPerformance = async (data) => aiApi.post('/predict', data)
export const getRecommendationsFromAI = async (data) => aiApi.post('/recommend', data)
export const analyzeGaps = async (data) => aiApi.post('/analyze-gaps', data)
export const getAIHealth = async () => aiApi.get('/health')
export const getModelMetrics = async () => aiApi.get('/model-metrics')

// --- RAG APIs ---
export const askRAG = async (data) => aiApi.post('/rag/query', data)
export const generateQuiz = async (data) => aiApi.post('/rag/teacher-assistant', data)
export const generateStudyPlan = async (data) => aiApi.post('/rag/study-plan', data)
export const getRAGDocuments = async () => aiApi.get('/rag/documents')

export default api
