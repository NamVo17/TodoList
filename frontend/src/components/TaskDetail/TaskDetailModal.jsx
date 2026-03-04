import React, { useState, useEffect } from 'react'
import { useTasks } from '../../hooks/useTasks'
import { taskAPI } from '../../services/api'
import TaskDetailHeader from './TaskDetailHeader'
import TaskDetailContent from './TaskDetailContent'
import TaskDetailSidebar from './TaskDetailSidebar'
import TaskDetailFooter from './TaskDetailFooter'

const TaskDetailModal = ({ taskId, isOpen, onClose }) => {
  const { tasks, updateTask, deleteTask } = useTasks()
  const [task, setTask] = useState(null)
  const [editingTask, setEditingTask] = useState(null)
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isOpen && taskId) {
      loadTaskWithSubtasks()
    }
  }, [isOpen, taskId])

  const loadTaskWithSubtasks = async () => {
    try {
      setLoading(true)
      const response = await taskAPI.getTaskById(taskId)
      if (response.success) {
        setTask(response.data)
        setEditingTask({ ...response.data })
      }
    } catch (err) {
      console.error('Failed to load task details:', err)
      // Fallback to tasks array
      const foundTask = tasks.find(t => t.id === taskId)
      if (foundTask) {
        setTask(foundTask)
        setEditingTask({ ...foundTask })
      }
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    if (editingTask && editingTask.id) {
      setSaving(true)
      try {
        await updateTask(editingTask.id, {
          title: editingTask.title,
          description: editingTask.description,
          priority: editingTask.priority,
          due_date: editingTask.due_date,
          category: editingTask.category,
          completed: editingTask.completed
        })
        // Reload task to ensure subtasks are properly synced
        await loadTaskWithSubtasks()
        onClose()
      } catch (err) {
        console.error('Failed to save task:', err)
      } finally {
        setSaving(false)
      }
    }
  }

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task? This action cannot be undone.')) {
      deleteTask(editingTask.id)
      onClose()
    }
  }

  const handleTitleChange = (value) => {
    setEditingTask(prev => ({ ...prev, title: value }))
  }

  const handleDescriptionChange = (value) => {
    setEditingTask(prev => ({ ...prev, description: value }))
  }

  const handleTaskChange = (updatedTask) => {
    setEditingTask(updatedTask)
  }

  const handleSubtasksChange = (subtasks) => {
    setEditingTask(prev => ({ ...prev, sub_tasks: subtasks }))
  }

  if (!isOpen || !editingTask) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md">
      {/* Task Detail Modal Container */}
      <div className="bg-white dark:bg-[#16212c] w-full max-w-5xl max-h-[90vh] rounded-xl shadow-2xl flex flex-col border border-slate-200 dark:border-slate-800 overflow-hidden">
        
        {/* Header */}
        <TaskDetailHeader onClose={onClose} />

        {/* Body - Two Columns */}
        <div className="flex-1 overflow-hidden custom-scrollbar flex flex-col md:flex-row">
          {/* Left Column: Content */}
          <TaskDetailContent 
            task={editingTask}
            onTitleChange={handleTitleChange}
            onDescriptionChange={handleDescriptionChange}
            onSubtasksChange={handleSubtasksChange}
          />

          {/* Right Column: Sidebar */}
          <TaskDetailSidebar 
            task={editingTask}
            onTaskChange={handleTaskChange}
          />
        </div>

        {/* Footer */}
        <TaskDetailFooter 
          onCancel={onClose}
          onSave={handleSave}
          onDelete={handleDelete}
          saving={saving}
        />
      </div>
    </div>
  )
}

export default TaskDetailModal
