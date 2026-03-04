/**
 * Validation middleware for task input
 */
export const validateTask = (req, res, next) => {
  const { title, description } = req.body

  // Validate title
  if (!title) {
    return res.status(400).json({
      success: false,
      error: 'Validation Error',
      message: 'Title is required'
    })
  }

  if (typeof title !== 'string') {
    return res.status(400).json({
      success: false,
      error: 'Validation Error',
      message: 'Title must be a string'
    })
  }

  if (title.trim().length === 0) {
    return res.status(400).json({
      success: false,
      error: 'Validation Error',
      message: 'Title cannot be empty'
    })
  }

  if (title.length > 255) {
    return res.status(400).json({
      success: false,
      error: 'Validation Error',
      message: 'Title cannot exceed 255 characters'
    })
  }

  // Validate description if provided
  if (description && typeof description !== 'string') {
    return res.status(400).json({
      success: false,
      error: 'Validation Error',
      message: 'Description must be a string'
    })
  }

  next()
}

/**
 * Validate task ID
 */
export const validateTaskId = (req, res, next) => {
  const { id } = req.params

  if (!id) {
    return res.status(400).json({
      success: false,
      error: 'Validation Error',
      message: 'Task ID is required'
    })
  }

  next()
}
