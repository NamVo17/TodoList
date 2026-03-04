import dotenv from 'dotenv'

dotenv.config()

export default {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  supabaseUrl: process.env.SUPABASE_URL,
  supabaseKey: process.env.SUPABASE_ANON_KEY,
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5174'
}
