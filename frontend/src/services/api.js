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

let authTokenPromise = null
export const ensureToken = async () => {
  let token = localStorage.getItem('alp_token')
  if (token) return token
  if (!authTokenPromise) {
    authTokenPromise = axios.post(`${API_BASE_URL}/auth/login`, {
      email: 'student001@alp.edu',
      password: 'password123'
    }).then(res => {
      const t = res.data?.data?.token
      if (t) localStorage.setItem('alp_token', t)
      return t
    }).catch(err => {
      console.warn('Auto token fetch failed', err)
      return null
    }).finally(() => {
      authTokenPromise = null
    })
  }
  return authTokenPromise
}

api.interceptors.request.use(async (config) => {
  if (config.url?.startsWith('/auth/')) return config
  let token = localStorage.getItem('alp_token')
  if (!token) {
    token = await ensureToken()
  }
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

// --- Authentication APIs ---
export const login = async (credentials) => api.post('/auth/login', credentials)
export const register = async (data) => api.post('/auth/register', data)

// --- Student APIs ---
export const getStudents = async () => api.get('/students')
export const getStudentById = async (id) => api.get(`/students/${id}`)
export const getStudentByEmail = async (email) => api.get(`/students/email/${email}`)
export const updateStudentProfile = async (id, data) => api.put(`/students/${id}`, data)
export const getDashboard = async (studentId) => api.get(`/dashboard/students/${studentId}`)

// --- Attendance APIs ---
export const getAttendance = async (studentId) => api.get(`/attendance/student/${studentId}`)
export const recordAttendance = async (data) => api.post('/attendance', data)

// --- Assessment APIs ---
export const getAssessments = async () => api.get('/assessments')
export const createAssessment = async (data) => api.post('/assessments', data)
export const getStudentAssessmentResults = async (studentId) => api.get(`/assessments/student/${studentId}/results`)
export const recordAssessmentResult = async (assessmentId, studentId, data) => api.post(`/assessments/${assessmentId}/student/${studentId}/results`, data)

// --- Learning Gaps APIs ---
export const getLearningGaps = async (studentId) => api.get(`/learning-gaps/student/${studentId}`)
export const resolveLearningGap = async (gapId) => api.put(`/learning-gaps/${gapId}/resolve`)

// --- Analytics & Recommendations APIs ---
export const getAnalytics = async () => api.get('/analytics/overview')
export const getStudentPerformance = async (studentId) => api.get(`/analytics/students/${studentId}`)
export const getRecommendations = async (studentId) => api.get(`/recommendations/student/${studentId}`)
export const getCourses = async () => api.get('/courses')
export const getTeachers = async () => api.get('/teachers')

// --- User Management (Admin) ---
export const getAllUsers = async () => api.get('/users')
export const createUser = async (data) => api.post('/users', data)
export const updateUser = async (id, data) => api.put(`/users/${id}`, data)
export const toggleUserStatus = async (id) => api.put(`/users/${id}/toggle-status`)
export const deleteUser = async (id) => api.delete(`/users/${id}`)

// --- AI & Machine Learning APIs ---
export const predictPerformance = async (data) => aiApi.post('/predict', data)
export const getRecommendationsFromAI = async (data) => aiApi.post('/recommend', data)
export const analyzeGaps = async (data) => aiApi.post('/analyze-gaps', data)
export const getAIHealth = async () => aiApi.get('/health')
export const getModelMetrics = async () => aiApi.get('/model-metrics')

// --- RAG AI Learning Assistant APIs ---
export const askRAG = async (data) => aiApi.post('/rag/query', data)
export const generateQuiz = async (data) => aiApi.post('/rag/quiz', data)
export const saveQuizResult = async (data) => aiApi.post('/rag/quiz/save', data)
export const summarizeTopic = async (data) => aiApi.post('/rag/summary', data)
export const explainSimply = async (data) => aiApi.post('/rag/explain', data)
export const giveExample = async (data) => aiApi.post('/rag/example', data)
export const generateStudyPlan = async (data) => aiApi.post('/rag/study-plan', data)

// --- Document Management (Knowledge Base) ---
export const getRAGDocuments = async () => aiApi.get('/rag/documents')
export const uploadRAGDocument = async (formData) => aiApi.post('/rag/documents/upload', formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
})
export const deleteRAGDocument = async (docId) => aiApi.delete(`/rag/documents/${docId}`)
export const reindexRAG = async () => aiApi.post('/rag/reindex')

// --- Deep Learning Neural Engine APIs ---
export const predictDeepLearning = async (data) => aiApi.post('/deep-learning/predict', data)
export const simulateDeepLearning = async (data) => aiApi.post('/deep-learning/simulate', data)
export const getDeepLearningArchitecture = async () => aiApi.get('/deep-learning/architecture')
export const analyzeCohortDeepLearning = async (students) => aiApi.post('/deep-learning/cohort', { students })

// --- System & Course Management APIs ---
export const createCourse = async (data) => api.post('/courses', data)
export const getSystemHealth = async () => api.get('/health')

export default api

