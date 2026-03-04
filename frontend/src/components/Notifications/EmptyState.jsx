import React from 'react'

/**
 * Empty state component
 * Shows when there are no tasks
 */
const EmptyState = ({ message = 'No tasks yet', icon = 'task_alt', action = null }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
      <span className="material-symbols-outlined text-6xl text-slate-300 dark:text-slate-700 mb-4">
        {icon}
      </span>
      <h3 className="text-xl font-semibold text-slate-700 dark:text-slate-300 mb-2">
        {message}
      </h3>
      <p className="text-slate-500 dark:text-slate-400 mb-6 max-w-sm">
        Create a new task to get started on your journey to productivity.
      </p>
      {action && <>{action}</>}
    </div>
  )
}

export default EmptyState
