/**
 * Response formatter utility
 * Standardizes all API responses
 */
export const successResponse = (data, message = 'Success') => ({
  success: true,
  message,
  data
})

export const errorResponse = (error, statusCode = 500) => ({
  success: false,
  error: error.message || 'Internal Server Error',
  statusCode
})

/**
 * Async handler wrapper
 * Catches async errors and passes to error handler
 */
export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next)
}
