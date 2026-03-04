import React, { useState, useEffect } from 'react'
import { subTaskAPI } from '../../services/api'

const TaskDetailContent = ({ task, onTitleChange, onDescriptionChange, onSubtasksChange }) => {
  const [subtasks, setSubtasks] = useState(task?.sub_tasks || [])
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (task?.sub_tasks) {
      setSubtasks(task.sub_tasks)
    }
  }, [task])

  const completedSubtasks = subtasks.filter(s => s.completed).length
  const totalSubtasks = subtasks.length
  const progressPercentage = totalSubtasks > 0 ? Math.round((completedSubtasks / totalSubtasks) * 100) : 0

  const toggleSubtask = async (id) => {
    try {
      setLoading(true)
      const result = await subTaskAPI.toggleSubTask(id)
      if (result.success) {
        const updated = subtasks.map(st => st.id === id ? result.data : st)
        setSubtasks(updated)
        onSubtasksChange(updated)
      }
    } catch (err) {
      console.error('Failed to toggle subtask:', err)
    } finally {
      setLoading(false)
    }
  }

  const deleteSubtask = async (id) => {
    try {
      setLoading(true)
      const result = await subTaskAPI.deleteSubTask(id)
      if (result.success) {
        const updated = subtasks.filter(st => st.id !== id)
        setSubtasks(updated)
        onSubtasksChange(updated)
      }
    } catch (err) {
      console.error('Failed to delete subtask:', err)
    } finally {
      setLoading(false)
    }
  }

  const addSubtask = async () => {
    if (!newSubtaskTitle.trim()) return

    try {
      setLoading(true)
      const result = await subTaskAPI.createSubTask(task.id, { title: newSubtaskTitle })
      if (result.success) {
        const updated = [...subtasks, result.data]
        setSubtasks(updated)
        onSubtasksChange(updated)
        setNewSubtaskTitle('')
      }
    } catch (err) {
      console.error('Failed to create subtask:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex-1 p-8 space-y-8 border-r border-slate-200 dark:border-slate-800 overflow-y-auto custom-scrollbar">
      
      {/* Title Section */}
      <div className="space-y-2">
        <input
          type="text"
          value={task?.title || ''}
          onChange={(e) => onTitleChange(e.target.value)}
          className="w-full bg-transparent border-none text-3xl font-black text-slate-900 dark:text-white focus:ring-0 p-0 placeholder:text-slate-400 outline-none"
          placeholder="Task Title"
        />
        {task?.category && (
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span className="material-symbols-outlined text-sm">folder</span>
            <span>{task.category}</span>
          </div>
        )}
      </div>

      {/* Description Section */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
          <span className="material-symbols-outlined text-lg">notes</span>
          <h3>Description</h3>
        </div>
        <textarea
          value={task?.description || ''}
          onChange={(e) => onDescriptionChange(e.target.value)}
          className="w-full min-h-[120px] bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg p-4 text-slate-800 dark:text-slate-200 focus:ring-1 focus:ring-primary focus:border-primary placeholder:text-slate-500 leading-relaxed transition-all resize-none"
          placeholder="Add a detailed description..."
        />
      </div>

      {/* Sub-tasks Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
            <span className="material-symbols-outlined text-lg">checklist</span>
            <h3>Sub-tasks</h3>
          </div>
          {totalSubtasks > 0 && (
            <span className="text-xs font-medium bg-primary/10 text-primary px-2 py-0.5 rounded-full">
              {progressPercentage}% Complete
            </span>
          )}
        </div>

        {/* Progress Bar */}
        {totalSubtasks > 0 && (
          <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        )}

        {/* Subtasks List */}
        <ul className="space-y-2">
          {subtasks.map(subtask => (
            <li 
              key={subtask.id}
              className="group flex items-center justify-between gap-3 p-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-3 flex-1">
                <input
                  type="checkbox"
                  checked={subtask.completed}
                  onChange={() => toggleSubtask(subtask.id)}
                  disabled={loading}
                  className="w-4 h-4 text-primary bg-transparent border-slate-300 dark:border-slate-600 rounded focus:ring-primary transition-all cursor-pointer disabled:opacity-50"
                />
                <div className="flex-1">
                  <span className={`text-sm block ${
                    subtask.completed
                      ? 'text-slate-500 line-through decoration-slate-400'
                      : 'text-slate-700 dark:text-slate-300'
                  }`}>
                    {subtask.title}
                  </span>
                  {subtask.due_date && (
                    <span className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[12px]">schedule</span>
                      {new Date(subtask.due_date).toLocaleString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  )}
                </div>
              </div>
              <button
                onClick={() => deleteSubtask(subtask.id)}
                disabled={loading}
                className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-500 transition-all disabled:opacity-50"
              >
                <span className="material-symbols-outlined text-sm">delete</span>
              </button>
            </li>
          ))}
        </ul>

        {/* Add New Subtask */}
        <div className="flex gap-2 mt-4">
          <input
            type="text"
            value={newSubtaskTitle}
            onChange={(e) => setNewSubtaskTitle(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') addSubtask()
            }}
            disabled={loading}
            className="flex-1 px-3 py-2 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-700 dark:text-slate-300 placeholder:text-slate-500 focus:ring-1 focus:ring-primary focus:border-primary transition-all disabled:opacity-50"
            placeholder="Add a new sub-task..."
          />
          <button
            onClick={addSubtask}
            disabled={loading || !newSubtaskTitle.trim()}
            className="px-3 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="material-symbols-outlined text-sm">add</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default TaskDetailContent

              
