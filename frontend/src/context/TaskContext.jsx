import React, { createContext, useState, useCallback, useEffect } from 'react'
import { taskAPI } from '../services/api'

export const TaskContext = createContext()

export const TaskProvider = ({ children }) => {
  // State management
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedTaskId, setSelectedTaskId] = useState(null)
  const [isTaskDetailOpen, setIsTaskDetailOpen] = useState(false)
  const [stats, setStats] = useState({ total: 0, completed: 0, active: 0, percentage: 0 })

  /**
   * Fetch tasks from API
   */
  const fetchTasks = useCallback(async (status = 'all') => {
    try {
      setLoading(true)
      setError(null)
      const response = await taskAPI.getTasks(status)
      
      if (response.success) {
        setTasks(response.data || [])
      } else {
        throw new Error(response.message)
      }
    } catch (err) {
      const errorMessage = err.message || 'Failed to fetch tasks'
      setError(errorMessage)
      console.error('Fetch tasks error:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  /**
   * Fetch statistics
   */
  const fetchStats = useCallback(async () => {
    try {
      const response = await taskAPI.getStats()
      if (response.success) {
        setStats(response.data)
      }
    } catch (err) {
      console.error('Fetch stats error:', err)
    }
  }, [])

  /**
   * Add task
   */
  const addTask = useCallback(async (taskData) => {
    try {
      setError(null)
      const response = await taskAPI.createTask(taskData)

      if (response.success) {
        setTasks(prev => [response.data, ...prev])
        await fetchStats()
        return response.data
      } else {
        throw new Error(response.message)
      }
    } catch (err) {
      const errorMessage = err.message || 'Failed to create task'
      setError(errorMessage)
      throw err
    }
  }, [fetchStats])

  /**
   * Update task
   */
  const updateTask = useCallback(async (id, updates) => {
    try {
      setError(null)
      const response = await taskAPI.updateTask(id, updates)

      if (response.success) {
        setTasks(prev =>
          prev.map(task => task.id === id ? response.data : task)
        )
        return response.data
      } else {
        throw new Error(response.message)
      }
    } catch (err) {
      const errorMessage = err.message || 'Failed to update task'
      setError(errorMessage)
      throw err
    }
  }, [])

  /**
   * Delete task
   */
  const deleteTask = useCallback(async (id) => {
    try {
      setError(null)
      const response = await taskAPI.deleteTask(id)

      if (response.success) {
        setTasks(prev => prev.filter(task => task.id !== id))
        await fetchStats()
        return true
      } else {
        throw new Error(response.message)
      }
    } catch (err) {
      const errorMessage = err.message || 'Failed to delete task'
      setError(errorMessage)
      throw err
    }
  }, [fetchStats])

  /**
   * Toggle task completion
   */
  const toggleTask = useCallback(async (id) => {
    try {
      setError(null)
      const response = await taskAPI.toggleTask(id)

      if (response.success) {
        setTasks(prev =>
          prev.map(task => task.id === id ? response.data : task)
        )
        await fetchStats()
        return response.data
      } else {
        throw new Error(response.message)
      }
    } catch (err) {
      const errorMessage = err.message || 'Failed to toggle task'
      setError(errorMessage)
      throw err
    }
  }, [fetchStats])

  /**
   * Get filtered tasks based on active filter
   */
  /**
   * Return tasks based on the current active filter.  
   * Inbox = pending tasks with no due date.  
   * Today = tasks due today.  
   * Upcoming = tasks due after today.  
   * active/completed/all mirror server-side status.  
   */
  const getFilteredTasks = useCallback(() => {
    const now = new Date()
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate())

    const dueStart = (dateStr) => {
      const d = new Date(dateStr)
      return new Date(d.getFullYear(), d.getMonth(), d.getDate())
    }

    switch (activeFilter) {
      case 'active':
        return tasks.filter(t => !t.completed)
      case 'completed':
        return tasks.filter(t => t.completed)
      case 'inbox':
        return tasks.filter(t => !t.completed && !t.due_date)
      case 'today':
        return tasks.filter(t => {
          if (!t.due_date) return false
          return dueStart(t.due_date).getTime() === todayStart.getTime()
        })
      case 'upcoming':
        return tasks.filter(t => {
          if (!t.due_date) return false
          return dueStart(t.due_date).getTime() > todayStart.getTime()
        })
      case 'all':
      default:
        return tasks
    }
  }, [tasks, activeFilter])

  // Load tasks on mount and when filter changes
  useEffect(() => {
    // always pull full task list; client-side filtering will handle 
    // active/completed/inbox/today/upcoming.  This keeps sidebar counts
    // accurate even when the previously selected filter had narrowed tasks.
    fetchTasks('all')
  }, [activeFilter, fetchTasks])

  // Load stats on mount
  useEffect(() => {
    fetchStats()
  }, [fetchStats])

  const clearError = () => setError(null)

  // helper counts for sidebar
  const getInboxCount = useCallback(() => {
    return tasks.filter(t => !t.completed && !t.due_date).length
  }, [tasks])

  const getTodayCount = useCallback(() => {
    const now = new Date()
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    return tasks.filter(t => {
      if (!t.due_date) return false
      const dStart = new Date(new Date(t.due_date).getFullYear(), new Date(t.due_date).getMonth(), new Date(t.due_date).getDate())
      return dStart.getTime() === todayStart.getTime() && !t.completed
    }).length
  }, [tasks])

  const getUpcomingCount = useCallback(() => {
    const now = new Date()
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    return tasks.filter(t => {
      if (!t.due_date) return false
      const dStart = new Date(new Date(t.due_date).getFullYear(), new Date(t.due_date).getMonth(), new Date(t.due_date).getDate())
      return dStart.getTime() > todayStart.getTime() && !t.completed
    }).length
  }, [tasks])

  const value = {
    // State
    tasks,
    loading,
    error,
    activeFilter,
    selectedTaskId,
    isTaskDetailOpen,
    stats,

    // Actions
    setActiveFilter,
    setSelectedTaskId,
    setIsTaskDetailOpen,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
    getFilteredTasks,
    getInboxCount,
    getTodayCount,
    getUpcomingCount,
    clearError,
    fetchTasks,
    fetchStats,

    // Helper methods
    openTaskDetail: (taskId) => {
      setSelectedTaskId(taskId)
      setIsTaskDetailOpen(true)
    },
    closeTaskDetail: () => {
      setIsTaskDetailOpen(false)
      setSelectedTaskId(null)
    },

    // Statistics helpers
    getActiveTasks: () => tasks.filter(t => !t.completed),
    getCompletedTasks: () => tasks.filter(t => t.completed),
  }

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  )
}
