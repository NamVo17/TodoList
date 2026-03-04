import React from 'react'
import { useTasks } from '../../hooks/useTasks'
import { CATEGORIES } from '../../utils/constants'

const Sidebar = () => {
  const { activeFilter, setActiveFilter, getInboxCount, getTodayCount, getUpcomingCount } = useTasks()

  const navigationItems = [
    { id: 'inbox', label: 'Inbox', icon: 'inbox', count: getInboxCount() },
    { id: 'today', label: 'Today', icon: 'calendar_today', count: getTodayCount() },
    { id: 'upcoming', label: 'Upcoming', icon: 'event_upcoming', count: getUpcomingCount() },
    { id: 'filters', label: 'Filters & Labels', icon: 'filter_list' }
  ]

  return (
    <aside className="w-64 flex-shrink-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark flex flex-col">
      {/* Logo */}
      <div className="p-6 flex items-center gap-3">
        <div className="bg-primary rounded-lg p-1.5 flex items-center justify-center">
          <span className="material-symbols-outlined text-white">check_circle</span>
        </div>
        <h1 className="text-xl font-bold tracking-tight dark:text-white">TaskFlow</h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1">
        {navigationItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveFilter(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              activeFilter === item.id
                ? 'bg-primary/15 text-primary'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className="text-sm font-medium">{item.label}</span>
            {item.count !== undefined && (
              <span className="ml-auto text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full font-bold">
                {item.count}
              </span>
            )}
          </button>
        ))}
      </nav>

      {/* Projects Section */}
      <div className="px-4 py-4">
        <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Projects</p>
        <div className="space-y-1">
          {CATEGORIES.map(cat => (
            <div
              key={cat.id}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <span className={`size-2 rounded-full bg-${cat.color}-500`}></span>
              <span className="text-sm font-medium">{cat.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Add Category Button */}
      <div className="p-4 mt-auto">
        <button className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-primary text-white text-sm font-bold hover:bg-primary/90 transition-colors">
          <span className="material-symbols-outlined text-[20px]">add</span>
          <span>Add Category</span>
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
