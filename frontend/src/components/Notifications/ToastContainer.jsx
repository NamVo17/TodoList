import React, { useEffect, useState } from 'react'

/**
 * Toast notification component
 * Shows temporary notification messages
 */
const Toast = ({ message, type = 'success', duration = 3000, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration)
    return () => clearTimeout(timer)
  }, [duration, onClose])

  const bgColor = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    warning: 'bg-orange-500',
    info: 'bg-blue-500'
  }[type]

  const icon = {
    success: 'check_circle',
    error: 'error',
    warning: 'warning',
    info: 'info'
  }[type]

  return (
    <div className={`${bgColor} text-white px-6 py-4 rounded-lg shadow-lg flex items-center gap-3 animate-pulse`}>
      <span className="material-symbols-outlined">{icon}</span>
      <p className="text-sm font-medium">{message}</p>
    </div>
  )
}

/**
 * Toast container for managing multiple toasts
 */
const ToastContainer = () => {
  const [toasts, setToasts] = useState([])

  // Global toast function
  window.showToast = (message, type = 'success') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
    return id
  }

  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 space-y-2 pointer-events-auto">
      {toasts.map(toast => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  )
}

export default ToastContainer
