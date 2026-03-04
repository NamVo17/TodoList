import React from 'react'
import { useTasks } from '../../hooks/useTasks'
import TaskItem from './TaskItem'
import EmptyState from '../Notifications/EmptyState'

const TaskList = () => {
  const { tasks, loading, getFilteredTasks } = useTasks()
  const filteredTasks = getFilteredTasks()

  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map(i => (
          <div
            key={i}
            className="h-20 bg-slate-200 dark:bg-slate-800 rounded-xl animate-pulse"
          />
        ))}
      </div>
    )
  }

  if (!filteredTasks || filteredTasks.length === 0) {
    return <EmptyState message="No tasks in this category" icon="inbox" />
  }

  return (
    <div className="space-y-3">
      {/* Section Header */}
      <div className="flex items-center gap-4 px-4 py-2">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
          {filteredTasks.length} Task{filteredTasks.length !== 1 ? 's' : ''}
        </p>
        <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800"></div>
      </div>

      {/* Task Items */}
      <div className="space-y-3">
        {filteredTasks.map(task => (
          <TaskItem key={task.id} task={task} />
        ))}
      </div>
    </div>
  )
}

export default TaskList
