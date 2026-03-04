import jwt from 'jsonwebtoken'

/**
 * Middleware to extract and validate user ID from JWT token
 * The token is issued by Supabase Auth and contains the user ID in the 'sub' claim
 */
export const extractUserFromToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized',
        message: 'No authorization token provided'
      })
    }

    const token = authHeader.substring(7)

    // Decode JWT token (without verification, since Supabase already verified it)
    // The 'sub' claim contains the user ID
    const decoded = jwt.decode(token)

    if (!decoded || !decoded.sub) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized',
        message: 'Invalid token format'
      })
    }

    // Attach user ID and token to request object for use in controllers
    req.user = {
      id: decoded.sub,
      email: decoded.email,
      aud: decoded.aud
    }
    req.token = token  // Store the token for authenticated Supabase client

    next()
  } catch (error) {
    return res.status(401).json({
      success: false,
      error: 'Unauthorized',
      message: 'Invalid or malformed token'
    })
  }
}
