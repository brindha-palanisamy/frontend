import axios from 'axios'

const BASE_URL = 'http://localhost:8000'

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
})

// POST /emotion — detect emotion from journal text
export const detectEmotion = (text) =>
  api.post('/emotion', { text }).then((r) => r.data)

// POST /motivation — get Gemini-generated motivation content
export const getMotivation = (emotion) =>
  api.post('/motivation', { emotion }).then((r) => r.data)

// POST /recommendation — get wellness recommendations
export const getRecommendation = (emotion) =>
  api.post('/recommendation', { emotion }).then((r) => r.data)

// POST /chat — conversational chatbot
export const sendChatMessage = (message, history = []) =>
  api.post('/chat', { message, history }).then((r) => r.data)

export default api
