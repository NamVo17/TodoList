import React from 'react'
import { getFormattedDate } from '../utils/helpers.js'
import { useTasks } from '../hooks/useTasks.js'
import Header from '../components/Header/Header.jsx'
import QuickAdd from '../components/QuickAdd/QuickAdd.jsx'
import TaskList from '../components/TaskList/TaskList.jsx'
import LoadingSpinner from '../components/Notifications/LoadingSpinner'
import EmptyState from '../components/Notifications/EmptyState'
import ErrorAlert from '../components/Notifications/ErrorAlert'

const Dashboard = () => {
  const currentDate = getFormattedDate()
  const { activeFilter, setActiveFilter, loading, error, clearError, tasks, getFilteredTasks } = useTasks()

  const filters = [
    { id: 'all', label: 'All Tasks', icon: 'inbox' },
    { id: 'active', label: 'Active', icon: 'assignment' },
    { id: 'completed', label: 'Completed', icon: 'done_all' },
  ]

  const titleByFilter = {
    all: "All Tasks",
    active: "Active Tasks",
    completed: "Completed Tasks",
    inbox: "Inbox",
    today: "Today's Tasks",
    upcoming: "Upcoming Tasks"
  }

  const filteredTasks = getFilteredTasks()
  const hasNoTasks = filteredTasks.length === 0

  return (
    <main className="flex-1 flex flex-col min-w-0 bg-white dark:bg-slate-950">
      {/* Header */}
      <Header />

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Dashboard Title & Filter Buttons */}
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                {titleByFilter[activeFilter] || "Today's Tasks"}
              </h2>
              <p className="text-slate-500 dark:text-slate-400 font-medium">{currentDate}</p>
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex gap-2 flex-wrap">
            {filters.map(filter => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeFilter === filter.id
                    ? 'bg-primary text-white shadow-lg shadow-primary/20'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">{filter.icon}</span>
                {filter.label}
              </button>
            ))}
          </div>

          {/* Error Alert */}
          {error && <ErrorAlert message={error} onDismiss={clearError} />}

          {/* Loading State */}
          {loading ? (
            <LoadingSpinner />
          ) : (
            <>
              {/* Quick Add Input */}
              <QuickAdd />

              {/* Task List or Empty State */}
              {hasNoTasks ? (
                <EmptyState 
                  message={`No ${activeFilter === 'all' ? '' : activeFilter} tasks yet`}
                  icon={activeFilter === 'completed' ? 'done_all' : 'task_alt'}
                />
              ) : (
                <TaskList />
              )}
            </>
          )}
        </div>
      </div>
    </main>
  )
}

export default Dashboard
