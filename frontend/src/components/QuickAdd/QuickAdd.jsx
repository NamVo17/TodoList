import React, { useState } from 'react'
import { useTasks } from '../../hooks/useTasks'

const QuickAdd = () => {
  const { addTask } = useTasks()
  const [taskInput, setTaskInput] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Work')
  const [isLoading, setIsLoading] = useState(false)

  const handleAddTask = async () => {
    if (!taskInput.trim()) {
      window.showToast?.('Please enter a task title', 'warning')
      return
    }

    if (taskInput.trim().length > 255) {
      window.showToast?.('Task title cannot exceed 255 characters', 'warning')
      return
    }

    try {
      setIsLoading(true)
      await addTask({
        title: taskInput.trim(),
        category: selectedCategory,
        description: '',
        priority: null
      })
      setTaskInput('')
      window.showToast?.('Task created successfully!', 'success')
    } catch (err) {
      window.showToast?.(err.message || 'Failed to create task', 'error')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-1 flex items-center shadow-sm">
      <div className="flex items-center px-4">
        <span className="material-symbols-outlined text-primary">add_circle</span>
      </div>

      <input
        type="text"
        value={taskInput}
        onChange={(e) => setTaskInput(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
        disabled={isLoading}
        className="flex-1 bg-transparent border-none focus:ring-0 text-slate-800 dark:text-slate-100 py-4 placeholder-slate-400 outline-none disabled:opacity-50"
        placeholder="What needs to be done?"
      />

      <div className="flex items-center gap-2 pr-4">
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="text-slate-600 dark:text-slate-400 bg-transparent border-none focus:ring-0 text-sm py-1"
        >
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Daily">Daily</option>
        </select>
        
        <button
          onClick={handleAddTask}
          disabled={isLoading}
          className="bg-primary text-white px-4 py-1.5 rounded-lg text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center gap-1"
        >
          {isLoading ? (
            <>
              <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Adding...
            </>
          ) : (
            'Add Task'
          )}
        </button>
      </div>
    </div>
  )
}

export default QuickAdd
