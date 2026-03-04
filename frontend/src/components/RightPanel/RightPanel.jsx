import React from 'react'
import ProgressCard from './ProgressCard'
import UpcomingDeadlines from './UpcomingDeadlines'

const RightPanel = () => {
  const productivityTip = "The key to productivity is to prioritize the most difficult task first in the morning when your focus is highest."

  return (
    <aside className="w-80 flex-shrink-0 border-l border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark p-6 overflow-y-auto">
      {/* Title */}
      <h3 className="text-lg font-bold mb-6 text-slate-900 dark:text-white">Today's Progress</h3>

      {/* Progress Card */}
      <ProgressCard />

      {/* Stats and Tips */}
      <div className="mt-10 space-y-6">
        {/* Upcoming Deadlines */}
        <UpcomingDeadlines />

        {/* Productivity Tip */}
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Productivity Tip</p>
          <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl">
            <p className="text-xs italic text-slate-600 dark:text-slate-400 leading-relaxed">
              "{productivityTip}"
            </p>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default RightPanel
