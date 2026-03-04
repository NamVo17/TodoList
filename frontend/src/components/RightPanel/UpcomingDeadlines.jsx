import React from 'react'
import { formatTimeRemaining } from '../../utils/helpers'
import { useTasks } from '../../hooks/useTasks'

const UpcomingDeadlines = () => {
  const { tasks } = useTasks()
  const now = new Date()

  // pick nearest upcoming tasks with a due date that aren't completed
  const upcomingTasks = tasks
    .filter(t => t.due_date && !t.completed)
    .map(t => ({ ...t, due: new Date(t.due_date) }))
    .filter(t => t.due >= now)
    .sort((a, b) => a.due - b.due)
    .slice(0, 3)

  const deadlines = upcomingTasks.map(task => {
    const diffHours = Math.ceil((task.due - now) / (1000 * 60 * 60))
    return {
      id: task.id,
      title: task.title,
      icon: 'description',
      timeRemaining: formatTimeRemaining(diffHours),
      isUrgent: diffHours < 2
    }
  })

  return (
    <div>
      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Upcoming Deadlines</p>
      {deadlines.length === 0 ? (
        <p className="text-sm text-slate-500 dark:text-slate-400">No upcoming deadlines</p>
      ) : (
        <div className="space-y-4">
          {deadlines.map(deadline => (
            <div key={deadline.id} className="flex items-center gap-3">
              <div className="size-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400">
                <span className="material-symbols-outlined text-[20px]">{deadline.icon}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold truncate text-slate-900 dark:text-white">{deadline.title}</p>
                <p className={`text-[10px] font-semibold ${deadline.isUrgent ? 'text-red-500' : 'text-slate-400'}`}>
                  {deadline.timeRemaining}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default UpcomingDeadlines
