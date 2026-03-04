import React from 'react'

const TaskDetailFooter = ({ onCancel, onSave, onDelete, saving = false }) => {
  return (
    <footer className="px-8 py-4 bg-slate-50 dark:bg-[#0d161f] border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
      <button
        onClick={onDelete}
        disabled={saving}
        className="flex items-center gap-2 text-sm font-semibold text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 px-4 py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span className="material-symbols-outlined text-lg">delete</span>
        Delete Task
      </button>

      <div className="flex items-center gap-3">
        <button
          onClick={onCancel}
          disabled={saving}
          className="px-5 py-2 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Cancel
        </button>
        <button
          onClick={onSave}
          disabled={saving}
          className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg text-sm font-bold shadow-lg shadow-primary/20 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span className="material-symbols-outlined text-lg">
            {saving ? 'schedule' : 'save'}
          </span>
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </footer>
  )
}

export default TaskDetailFooter
