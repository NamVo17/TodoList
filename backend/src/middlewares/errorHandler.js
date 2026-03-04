/**
 * Error handler middleware
 * Catches and formats all errors consistently
 */
export const errorHandler = (err, req, res, next) => {
  console.error('Error:', err)

  // Supabase specific errors
  if (err.message === 'Failed to fetch') {
    return res.status(503).json({
      success: false,
      error: 'Database connection failed',
      message: 'Please try again later'
    })
  }

  // Validation error
  if (err.status === 400 || err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      error: 'Validation Error',
      message: err.message || 'Invalid input data'
    })
  }

  // Not found
  if (err.status === 404) {
    return res.status(404).json({
      success: false,
      error: 'Not Found',
      message: err.message || 'Resource not found'
    })
  }

  // Server error
  res.status(500).json({
    success: false,
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  })
}

/**
 * 404 handler
 */
export const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Not Found',
    message: `Route ${req.originalUrl} not found`
  })
}
