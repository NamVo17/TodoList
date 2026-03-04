import React from 'react'

const TaskDetailHeader = ({ onClose }) => {
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
      <div className="flex items-center gap-3">
        <span className="material-symbols-outlined text-primary">task_alt</span>
        <h2 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          Task Details
        </h2>
      </div>
      
      <div className="flex items-center gap-2">
        <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500 transition-colors">
          <span className="material-symbols-outlined text-xl">share</span>
        </button>
        <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500 transition-colors">
          <span className="material-symbols-outlined text-xl">more_horiz</span>
        </button>
        <div className="w-px h-6 bg-slate-200 dark:border-slate-800 mx-1"></div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500 transition-colors"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>
      </div>
    </header>
  )
}

export default TaskDetailHeader
