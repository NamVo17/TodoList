import React from 'react'
import { useTasks } from '../../hooks/useTasks'

const ProgressCard = () => {
  const { stats } = useTasks()
  const { total, completed, percentage } = stats

  return (
    <div className="bg-primary/10 dark:bg-primary/5 rounded-2xl p-6 border border-primary/20 flex flex-col items-center text-center">
      {/* Circular Progress */}
      <div className="relative size-32 mb-4">
        <svg className="size-full" viewBox="0 0 36 36">
          <path
            className="text-slate-200 dark:text-slate-800 stroke-current"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            fill="none"
            strokeWidth="3"
          ></path>
          <path
            className="text-primary stroke-current"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            fill="none"
            strokeDasharray={`${percentage}, 100`}
            strokeLinecap="round"
            strokeWidth="3"
          ></path>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-black text-primary">{percentage}%</span>
          <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Done</span>
        </div>
      </div>

      {/* Progress Text */}
      <h4 className="font-bold text-slate-900 dark:text-white">Keep it up!</h4>
      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
        You have completed {completed} out of {total} tasks.
      </p>
    </div>
  )
}

export default ProgressCard
