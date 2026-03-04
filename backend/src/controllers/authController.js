/**
 * Auth Controller - Backend auth endpoints are not needed anymore
 * because Supabase Auth is being used on the frontend directly.
 * The backend now only validates tokens for task API endpoints.
 */

// All authentication is handled by Supabase Auth on the frontend
// The backend middleware (extractUserFromToken) validates JWT tokens
// and attaches the user object to request

export const healthCheck = (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Auth service healthy',
    auth: req.user ? {
      id: req.user.id,
      email: req.user.email,
      authenticated: true
    } : {
      authenticated: false
    }
  })
}
