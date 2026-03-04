import express from 'express'
import { healthCheck } from '../controllers/authController.js'
import { extractUserFromToken } from '../middlewares/auth.js'

const router = express.Router()

/**
 * Auth Routes
 * Health check to verify auth is working
 */

// GET auth health check (requires token)
router.get('/check', extractUserFromToken, healthCheck)

export default router
