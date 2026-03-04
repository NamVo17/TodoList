import { createClient } from '@supabase/supabase-js'

// Initialize Supabase client for frontend
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://eyucksjiivpqaqbzvomh.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV5dWNrc2ppaXZwcWFxYnp2b21oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE2NjA0NDIsImV4cCI6MjA4NzIzNjQ0Mn0.FRD80QjGdYCNBBb0wPRMmjR-xZzaNE-FJCc501saNBs'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

/**
 * Auth Service - Handle user authentication
 */
export const authService = {
  /**
   * Sign up with email and password
   * Also creates a user profile in the profiles table
   */
  signUp: async (email, password, fullName) => {
    try {
      // Register user with Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName
          }
        }
      })

      if (authError) throw authError

      // Profile is automatically created by the database trigger (handle_new_user)
      // No need to insert manually

      return {
        success: true,
        message: 'Sign up successful! Please check your email to verify your account.',
        user: authData.user
      }
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Sign up failed'
      }
    }
  },

  /**
   * Sign in with email and password
   */
  signIn: async (email, password) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })

      if (error) throw error

      return {
        success: true,
        message: 'Signed in successfully',
        user: data.user,
        session: data.session
      }
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Sign in failed'
      }
    }
  },

  /**
   * Sign out current user
   */
  signOut: async () => {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) throw error

      return {
        success: true,
        message: 'Signed out successfully'
      }
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Sign out failed'
      }
    }
  },

  /**
   * Get current user session
   */
  getSession: async () => {
    try {
      const { data, error } = await supabase.auth.getSession()
      if (error) throw error

      return {
        success: true,
        session: data.session,
        user: data.session?.user
      }
    } catch (error) {
      return {
        success: false,
        error: error.message
      }
    }
  },

  /**
   * Get current authenticated user
   */
  getCurrentUser: async () => {
    try {
      const { data, error } = await supabase.auth.getUser()
      if (error) throw error

      return {
        success: true,
        user: data.user
      }
    } catch (error) {
      return {
        success: false,
        error: error.message
      }
    }
  },

  /**
   * Listen to auth state changes
   */
  onAuthStateChange: (callback) => {
    return supabase.auth.onAuthStateChange(callback)
  },

  /**
   * Get user profile
   */
  getUserProfile: async (userId) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single()

      if (error) throw error

      return {
        success: true,
        profile: data
      }
    } catch (error) {
      return {
        success: false,
        error: error.message
      }
    }
  },

  /**
   * Update user profile
   */
  updateUserProfile: async (userId, updates) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', userId)
        .select()
        .single()

      if (error) throw error

      return {
        success: true,
        profile: data
      }
    } catch (error) {
      return {
        success: false,
        error: error.message
      }
    }
  }
}
