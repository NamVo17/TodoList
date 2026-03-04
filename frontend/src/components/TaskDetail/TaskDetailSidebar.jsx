import React, { useState, useEffect } from 'react'

const TaskDetailSidebar = ({ task, onTaskChange }) => {
  const [selectedPriority, setSelectedPriority] = useState(task?.priority || 'medium')
  const [dueDate, setDueDate] = useState(task?.due_date ? new Date(task.due_date).toISOString().split('T')[0] : '')
  const [dueTime, setDueTime] = useState(task?.due_date ? new Date(task.due_date).toISOString().split('T')[1].slice(0, 5) : '09:00')

  useEffect(() => {
    if (task?.priority) setSelectedPriority(task.priority)
    if (task?.due_date) {
      const dateObj = new Date(task.due_date)
      setDueDate(dateObj.toISOString().split('T')[0])
      setDueTime(dateObj.toISOString().split('T')[1].slice(0, 5))
    }
  }, [task])

  const handlePriorityChange = (priority) => {
    setSelectedPriority(priority)
    onTaskChange({ ...task, priority })
  }

  const handleDueDateChange = (e) => {
    const newDate = e.target.value
    setDueDate(newDate)
    updateDueDateTime(newDate, dueTime)
  }

  const handleDueTimeChange = (e) => {
    const newTime = e.target.value
    setDueTime(newTime)
    updateDueDateTime(dueDate, newTime)
  }

  const updateDueDateTime = (date, time) => {
    if (date && time) {
      const dateTimeString = `${date}T${time}:00`
      onTaskChange({ ...task, due_date: new Date(dateTimeString).toISOString() })
    } else if (date) {
      onTaskChange({ ...task, due_date: new Date(date).toISOString() })
    }
  }

  const calculateDaysLeft = () => {
    if (!dueDate) return null
    const today = new Date()
    const due = new Date(`${dueDate}T${dueTime || '00:00'}:00`)
    const diffTime = due - today
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const daysLeft = calculateDaysLeft()

  const getPriorityColor = (priority) => {
    const colors = {
      low: 'bg-slate-400',
      medium: 'bg-orange-400',
      high: 'bg-red-500'
    }
    return colors[priority] || colors.medium
  }

  const getFormattedDateTime = () => {
    if (!dueDate) return null
    const dateObj = new Date(`${dueDate}T${dueTime}:00`)
    return dateObj.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="w-full md:w-[320px] bg-slate-50/50 dark:bg-slate-900/20 p-8 space-y-8 overflow-y-auto custom-scrollbar">

      {/* Meta Details */}
      <div className="space-y-6">

        {/* Due Date & Time */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Due Date & Time</label>
          <div className="space-y-2">
            <div className="flex gap-2">
              <input
                type="date"
                value={dueDate}
                onChange={handleDueDateChange}
                className="flex-1 px-2 py-0.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm dark:text-white transition-all"
              />
              <input
                type="time"
                value={dueTime}
                onChange={handleDueTimeChange}
                className="px-2 py-0.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm dark:text-white transition-all"
              />
            </div>
            {daysLeft !== null && (
              <div className="flex items-center justify-between px-2 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs">
                <span className="text-slate-600 dark:text-slate-400">
                  {getFormattedDateTime()}
                </span>
                <span className={daysLeft > 1 ? 'text-orange-500 font-semibold' : daysLeft > 0 ? 'text-red-500 font-semibold' : 'text-slate-500'}>
                  {daysLeft > 0 ? `${daysLeft}d left` : 'Overdue'}
                </span>
              </div>
            )}
          </div>
        </div>
        sdas
        {/* Priority */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Priority</label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'low', label: 'Low', color: 'bg-slate-400' },
              { id: 'medium', label: 'Med', color: 'bg-orange-400' },
              { id: 'high', label: 'High', color: 'bg-red-500' }
            ].map(priority => (
              <button
                key={priority.id}
                onClick={() => handlePriorityChange(priority.id)}
                className={`flex flex-col items-center justify-center gap-1 p-2 border rounded-lg transition-all ${selectedPriority === priority.id
                    ? 'border-2 border-primary bg-primary/5 ring-2 ring-primary/20'
                    : 'border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
              >
                <span className={`w-2 h-2 rounded-full ${priority.color}`}></span>
                <span className={`text-[10px] font-bold uppercase ${selectedPriority === priority.id ? 'text-primary' : 'text-slate-500'
                  }`}>
                  {priority.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Info Badges */}
      <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-3">
        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Info</p>
        <div className="space-y-2">
          {task?.category && (
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-sm text-slate-400">folder</span>
              <span className="text-sm text-slate-600 dark:text-slate-400">{task.category}</span>
            </div>
          )}
          {task?.created_at && (
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-sm text-slate-400">schedule</span>
              <span className="text-sm text-slate-600 dark:text-slate-400">
                Created {new Date(task.created_at).toLocaleDateString()}
              </span>
            </div>
          )}
          {selectedPriority && (
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${getPriorityColor(selectedPriority)}`}></span>
              <span className="text-sm text-slate-600 dark:text-slate-400 capitalize">{selectedPriority} Priority</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default TaskDetailSidebar
