import React, { createContext, useState, useEffect, useCallback } from 'react'
import { authService } from '../services/authService'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  /**
   * Initialize auth state on mount
   */
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        setLoading(true)
        const { success, user: currentUser, session: currentSession } = await authService.getCurrentUser()

        if (success && currentUser) {
          setUser(currentUser)
          setSession(currentSession)
          setIsAuthenticated(true)
        } else {
          setUser(null)
          setSession(null)
          setIsAuthenticated(false)
        }
      } catch (err) {
        console.error('Auth initialization error:', err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    initializeAuth()

    // Listen to auth state changes
    const { data } = authService.onAuthStateChange((event, session) => {
      console.log('Auth state changed:', event)
      setSession(session)
      setUser(session?.user || null)
      setIsAuthenticated(!!session?.user)
    })

    return () => {
      if (data?.subscription) {
        data.subscription.unsubscribe()
      }
    }
  }, [])

  /**
   * Sign up
   */
  const signUp = useCallback(async (email, password, fullName) => {
    try {
      setError(null)
      const result = await authService.signUp(email, password, fullName)

      if (!result.success) {
        setError(result.error)
        return result
      }

      return result
    } catch (err) {
      setError(err.message)
      return { success: false, error: err.message }
    }
  }, [])

  /**
   * Sign in
   */
  const signIn = useCallback(async (email, password) => {
    try {
      setError(null)
      const result = await authService.signIn(email, password)

      if (!result.success) {
        setError(result.error)
        return result
      }

      setUser(result.user)
      setSession(result.session)
      setIsAuthenticated(true)

      return result
    } catch (err) {
      setError(err.message)
      return { success: false, error: err.message }
    }
  }, [])

  /**
   * Sign out
   */
  const signOut = useCallback(async () => {
    try {
      setError(null)
      const result = await authService.signOut()

      if (result.success) {
        setUser(null)
        setSession(null)
        setIsAuthenticated(false)
      }

      return result
    } catch (err) {
      setError(err.message)
      return { success: false, error: err.message }
    }
  }, [])

  const value = {
    user,
    session,
    loading,
    error,
    isAuthenticated,
    signUp,
    signIn,
    signOut,
    setError
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
