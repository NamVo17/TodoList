import { createClient } from '@supabase/supabase-js'

// Initialize Supabase client
// Get these from your Supabase project settings
const supabaseUrl = process.env.SUPABASE_URL || 'https://eyucksjiivpqaqbzvomh.supabase.co'
const supabaseKey = process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV5dWNrc2ppaXZwcWFxYnp2b21oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE2NjA0NDIsImV4cCI6MjA4NzIzNjQ0Mn0.FRD80QjGdYCNBBb0wPRMmjR-xZzaNE-FJCc501saNBs'

export const supabase = createClient(supabaseUrl, supabaseKey)

/**
 * Create an authenticated Supabase client with a user's JWT token
 * This is necessary for RLS policies to work correctly on the backend
 */
export const createAuthenticatedClient = (jwtToken) => {
  return createClient(supabaseUrl, supabaseKey, {
    global: {
      headers: {
        Authorization: `Bearer ${jwtToken}`
      }
    }
  })
}

// Health check connection
export const checkSupabaseConnection = async () => {
  try {
    const { data, error } = await supabase
      .from('tasks')
      .select('count', { count: 'exact', head: true })

    if (error) throw error
    console.log('✓ Supabase connected successfully')
    return true
  } catch (error) {
    console.error('✗ Supabase connection failed:', error.message)
    return false
  }
}

