import { supabase } from './authService'

/**
 * API Configuration
 * Centralized API base URL and common settings
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const getApiHeaders = async () => {
  const headers = {
    'Content-Type': 'application/json',
  }

  // Get the current session and add authorization token
  const { data } = await supabase.auth.getSession()
  if (data?.session?.access_token) {
    headers['Authorization'] = `Bearer ${data.session.access_token}`
  }

  return headers
}

/**
 * Fetch wrapper with error handling
 */
export const fetchAPI = async (endpoint, options = {}) => {
  try {
    const url = `${API_BASE_URL}${endpoint}`
    const headers = await getApiHeaders()
    
    const response = await fetch(url, {
      headers,
      ...options,
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || data.error || 'API request failed')
    }

    return data
  } catch (error) {
    console.error(`API Error [${endpoint}]:`, error.message)
    throw error
  }
}

/**
 * Task API Service
 */
export const taskAPI = {
  /**
   * Get all tasks or filter by status
   * @param {string} status - 'all', 'active', or 'completed'
   */
  getTasks: (status = 'all') => {
    const query = status !== 'all' ? `?status=${status}` : ''
    return fetchAPI(`/tasks${query}`)
  },

  /**
   * Get single task by ID
   */
  getTaskById: (id) => {
    return fetchAPI(`/tasks/${id}`)
  },

  /**
   * Create new task
   */
  createTask: (taskData) => {
    return fetchAPI('/tasks', {
      method: 'POST',
      body: JSON.stringify(taskData),
    })
  },

  /**
   * Update task
   */
  updateTask: (id, taskData) => {
    return fetchAPI(`/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(taskData),
    })
  },

  /**
   * Toggle task completion status
   */
  toggleTask: (id) => {
    return fetchAPI(`/tasks/${id}/toggle`, {
      method: 'PATCH',
    })
  },

  /**
   * Delete task
   */
  deleteTask: (id) => {
    return fetchAPI(`/tasks/${id}`, {
      method: 'DELETE',
    })
  },

  /**
   * Get task statistics
   */
  getStats: () => {
    return fetchAPI('/tasks/stats')
  },
}

/**
 * SubTask API Service
 */
export const subTaskAPI = {
  /**
   * Create a new subtask
   */
  createSubTask: (taskId, subTaskData) => {
    return fetchAPI(`/tasks/${taskId}/subtasks`, {
      method: 'POST',
      body: JSON.stringify(subTaskData),
    })
  },

  /**
   * Update a subtask
   */
  updateSubTask: (id, subTaskData) => {
    return fetchAPI(`/tasks/subtasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(subTaskData),
    })
  },

  /**
   * Toggle subtask completion status
   */
  toggleSubTask: (id) => {
    return fetchAPI(`/tasks/subtasks/${id}/toggle`, {
      method: 'PATCH',
    })
  },

  /**
   * Delete a subtask
   */
  deleteSubTask: (id) => {
    return fetchAPI(`/tasks/subtasks/${id}`, {
      method: 'DELETE',
    })
  },
}
