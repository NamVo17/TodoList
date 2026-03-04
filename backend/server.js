import express from 'express'
import cors from 'cors'
import config from './src/config/env.js'
import { checkSupabaseConnection } from './src/config/supabase.js'
import { errorHandler, notFoundHandler } from './src/middlewares/errorHandler.js'
import taskRoutes from './src/routes/tasks.js'
import authRoutes from './src/routes/auth.js'

const app = express()

// Middleware
app.use(cors({
  origin: config.corsOrigin,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  credentials: true
}))

app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`)
  next()
})

// Health check route
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString()
  })
})

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/tasks', taskRoutes)

// 404 handler
app.use(notFoundHandler)

// Error handler (must be last)
app.use(errorHandler)

// Start server
const PORT = config.port

const startServer = async () => {
  try {
    // Check Supabase connection
    const isConnected = await checkSupabaseConnection()
    
    if (!isConnected && config.nodeEnv === 'production') {
      throw new Error('Failed to connect to Supabase')
    }

    app.listen(PORT, () => {
      console.log(`
╔════════════════════════════════════════════╗
║     Todo App API Server                    ║
║     Environment: ${config.nodeEnv.padEnd(28)}║
║     Port: ${PORT.toString().padEnd(36)}║
║     CORS Origin: ${config.corsOrigin.padEnd(28)}║
╚════════════════════════════════════════════╝
      `)
    })
  } catch (error) {
    console.error('Failed to start server:', error.message)
    process.exit(1)
  }
}

startServer()

export default app
