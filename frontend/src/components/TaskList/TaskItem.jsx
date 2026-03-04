import React from 'react'
import { useTasks } from '../../hooks/useTasks'

const TaskItem = ({ task }) => {
  const { toggleTask, deleteTask, openTaskDetail } = useTasks()
  const [isHovered, setIsHovered] = React.useState(false)
  const [isDeleting, setIsDeleting] = React.useState(false)

  const getCategoryColors = (category) => {
    const colors = {
      'Work': { bg: 'bg-orange-500/10', text: 'text-orange-500' },
      'Personal': { bg: 'bg-green-500/10', text: 'text-green-500' },
      'Daily': { bg: 'bg-blue-500/10', text: 'text-blue-500' }
    }
    return colors[category] || { bg: 'bg-slate-100 dark:bg-slate-800', text: 'text-slate-500' }
  }

  const getPriorityBadge = (priority) => {
    const colors = {
      low: { bg: 'bg-slate-100 dark:bg-slate-800', text: 'text-slate-600 dark:text-slate-400', dot: 'bg-slate-400' },
      medium: { bg: 'bg-orange-100 dark:bg-orange-900/20', text: 'text-orange-600 dark:text-orange-400', dot: 'bg-orange-400' },
      high: { bg: 'bg-red-100 dark:bg-red-900/20', text: 'text-red-600 dark:text-red-400', dot: 'bg-red-500' }
    }
    return colors[priority] || colors.medium
  }

  const getDueDateInfo = () => {
    if (!task.due_date) return null
    const dueDate = new Date(task.due_date)
    const today = new Date()
    const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate())
    const dueDateStart = new Date(dueDate.getFullYear(), dueDate.getMonth(), dueDate.getDate())
    
    const diffTime = dueDateStart - todayStart
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    return {
      formatted: dueDate.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      daysLeft: diffDays,
      isPast: diffDays < 0,
      isToday: diffDays === 0,
      isTomorrow: diffDays === 1
    }
  }

  const colors = getCategoryColors(task.category)
  const priorityColors = getPriorityBadge(task.priority)
  const dueInfo = getDueDateInfo()

  const handleToggle = async () => {
    try {
      await toggleTask(task.id)
      window.showToast?.(
        task.completed ? 'Task marked as pending' : 'Task completed!',
        'success'
      )
    } catch (err) {
      window.showToast?.(err.message || 'Failed to update task', 'error')
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this task?')) return

    try {
      setIsDeleting(true)
      await deleteTask(task.id)
      window.showToast?.('Task deleted successfully', 'success')
    } catch (err) {
      window.showToast?.(err.message || 'Failed to delete task', 'error')
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group flex items-center justify-between p-4 border rounded-xl transition-all shadow-sm ${
        task.completed
          ? 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 opacity-60'
          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-primary dark:hover:border-primary/50'
      }`}
    >
      <div className="flex items-start justify-between flex-1 gap-4">
        <div className="flex items-start gap-4">
          <label className="relative flex items-center cursor-pointer mt-1">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={handleToggle}
              className="peer h-6 w-6 rounded border-2 border-slate-300 dark:border-slate-700 bg-transparent text-primary focus:ring-primary focus:ring-offset-0 cursor-pointer"
            />
          </label>
          <div className="flex-1">
            <p
              className={`text-sm font-semibold cursor-pointer hover:text-primary transition-colors ${
                task.completed
                  ? 'text-slate-500 dark:text-slate-400 line-through'
                  : 'text-slate-900 dark:text-slate-100'
              }`}
              onClick={() => openTaskDetail(task.id)}
            >
              {task.title}
            </p>
            <div className="flex gap-2 mt-2 flex-wrap items-center">
              {task.category && (
                <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${colors.bg} ${colors.text}`}>
                  {task.category}
                </span>
              )}
              {task.priority && (
                <div className={`flex items-center gap-1 text-[10px] uppercase font-bold px-2 py-0.5 rounded ${priorityColors.bg} ${priorityColors.text}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${priorityColors.dot}`}></span>
                  {task.priority}
                </div>
              )}
              {dueInfo && (
                <div className={`flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded whitespace-nowrap ${
                  dueInfo.isPast
                    ? 'bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400'
                    : dueInfo.isToday || dueInfo.isTomorrow
                    ? 'bg-orange-100 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}>
                  <span className="material-symbols-outlined text-[12px]">schedule</span>
                  {dueInfo.formatted}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className={`flex items-center gap-1 transition-opacity flex-shrink-0 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
        <button
          onClick={() => openTaskDetail(task.id)}
          className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
          title="Edit task"
        >
          <span className="material-symbols-outlined text-[20px]">edit</span>
        </button>
        <button
          onClick={handleDelete}
          disabled={isDeleting}
          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors disabled:opacity-50"
          title="Delete task"
        >
          <span className="material-symbols-outlined text-[20px]">
            {isDeleting ? 'hourglass_empty' : 'delete'}
          </span>
        </button>
      </div>
    </div>
  )
}

export default TaskItem
