import React from 'react'

/**
 * Error alert component
 * Shows error messages to user
 */
const ErrorAlert = ({ message, onDismiss }) => {
  return (
    <div className="bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 rounded-lg p-4 mb-6">
      <div className="flex items-start gap-3">
        <span className="material-symbols-outlined text-red-600 dark:text-red-400 flex-shrink-0">
          error
        </span>
        <div className="flex-1">
          <h4 className="font-semibold text-red-800 dark:text-red-300 mb-1">
            Error
          </h4>
          <p className="text-sm text-red-700 dark:text-red-200">
            {message}
          </p>
        </div>
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        )}
      </div>
    </div>
  )
}

export default ErrorAlert
