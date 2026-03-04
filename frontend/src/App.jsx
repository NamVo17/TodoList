import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'
import LoadingSpinner from './components/Notifications/LoadingSpinner'
import Layout from './components/Layout/Layout'
import Sidebar from './components/Sidebar/Sidebar'
import Dashboard from './pages/Dashboard'
import RightPanel from './components/RightPanel/RightPanel'
import TaskDetailModal from './components/TaskDetail/TaskDetailModal'
import ToastContainer from './components/Notifications/ToastContainer'
import Login from './pages/Login'
import Register from './pages/Register'
import { TaskProvider } from './context/TaskContext'
import { ThemeProvider } from './context/ThemeContext'
import { useTasks } from './hooks/useTasks'

function DashboardLayout() {
  const { isTaskDetailOpen, selectedTaskId, closeTaskDetail } = useTasks()

  return (
    <>
      <Layout>
        <Sidebar />
        <Dashboard />
        <RightPanel />
      </Layout>
      <TaskDetailModal 
        taskId={selectedTaskId} 
        isOpen={isTaskDetailOpen}
        onClose={closeTaskDetail}
      />
      <ToastContainer />
    </>
  )
}

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return children
}

function AppRouter() {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      />

      {/* Default Route */}
      <Route
        path="/"
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />}
      />

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

function App() {
  return (
    <ThemeProvider>
      <TaskProvider>
        <Router>
          <AppRouter />
        </Router>
      </TaskProvider>
    </ThemeProvider>
  )
}

export default App
