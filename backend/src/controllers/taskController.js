import { supabase, createAuthenticatedClient } from '../config/supabase.js'

/**
 * Get all tasks or filter by status (for current authenticated user)
 * Query: ?status=completed|active|all
 */
export const getTasks = async (req, res, next) => {
  try {
    const { status } = req.query
    const userId = req.user.id
    const serviceSupabase = createAuthenticatedClient(req.token)

    let query = serviceSupabase
      .from('tasks')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    // Filter by status if provided
    if (status === 'completed') {
      query = query.eq('completed', true)
    } else if (status === 'active') {
      query = query.eq('completed', false)
    }
    // status='all' or no status parameter: return all tasks

    const { data, error } = await query

    if (error) throw error

    res.status(200).json({
      success: true,
      message: 'Tasks retrieved successfully',
      data: data || []
    })
  } catch (error) {
    next(error)
  }
}

/**
 * Get single task by ID (verify user owns it)
 */
export const getTaskById = async (req, res, next) => {
  try {
    const { id } = req.params
    const userId = req.user.id
    const serviceSupabase = createAuthenticatedClient(req.token)

    const { data, error } = await serviceSupabase
      .from('tasks')
      .select(`
        *,
        sub_tasks (*)
      `)
      .eq('id', id)
      .eq('user_id', userId)
      .single()

    if (error) {
      if (error.code === 'PGRST116') {
        return res.status(404).json({
          success: false,
          error: 'Not Found',
          message: 'Task not found'
        })
      }
      throw error
    }

    res.status(200).json({
      success: true,
      message: 'Task retrieved successfully',
      data
    })
  } catch (error) {
    next(error)
  }
}

/**
 * Create new task for current user
 * Body: { title: string, description?: string, category?: string, priority?: string, due_date?: string }
 */
export const createTask = async (req, res, next) => {
  try {
    const { title, description = '', category = 'Work', priority = 'medium', due_date = null } = req.body
    const userId = req.user.id
    const serviceSupabase = createAuthenticatedClient(req.token)

    const { data, error } = await serviceSupabase
      .from('tasks')
      .insert([
        {
          user_id: userId,
          title: title.trim(),
          description: description.trim(),
          category,
          priority,
          due_date,
          completed: false,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }
      ])
      .select()
      .single()

    if (error) throw error

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data
    })
  } catch (error) {
    next(error)
  }
}

/**
 * Update task (verify user owns it)
 * Body: { title?: string, description?: string, completed?: boolean, priority?: string, due_date?: string, ... }
 */
export const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params
    const userId = req.user.id
    const { title, description, completed, category, priority, due_date } = req.body
    const serviceSupabase = createAuthenticatedClient(req.token)

    // Verify the task belongs to the user
    const { data: existingTask, error: checkError } = await serviceSupabase
      .from('tasks')
      .select('user_id')
      .eq('id', id)
      .single()

    if (checkError || !existingTask || existingTask.user_id !== userId) {
      return res.status(404).json({
        success: false,
        error: 'Not Found',
        message: 'Task not found'
      })
    }

    // Build update object - only include fields that are provided
    const updateData = {
      updated_at: new Date().toISOString()
    }

    if (title !== undefined) updateData.title = title.trim()
    if (description !== undefined) updateData.description = description.trim()
    if (completed !== undefined) updateData.completed = completed
    if (category !== undefined) updateData.category = category
    if (priority !== undefined) updateData.priority = priority
    if (due_date !== undefined) updateData.due_date = due_date

    const { data, error } = await serviceSupabase
      .from('tasks')
      .update(updateData)
      .eq('id', id)
      .select()
      .single()

    if (error) {
      if (error.code === 'PGRST116') {
        return res.status(404).json({
          success: false,
          error: 'Not Found',
          message: 'Task not found'
        })
      }
      throw error
    }

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data
    })
  } catch (error) {
    next(error)
  }
}

/**
 * Delete task (verify user owns it)
 */
export const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params
    const userId = req.user.id
    const serviceSupabase = createAuthenticatedClient(req.token)

    // Verify the task belongs to the user
    const { data: existingTask, error: checkError } = await serviceSupabase
      .from('tasks')
      .select('user_id')
      .eq('id', id)
      .single()

    if (checkError || !existingTask || existingTask.user_id !== userId) {
      return res.status(404).json({
        success: false,
        error: 'Not Found',
        message: 'Task not found'
      })
    }

    const { error } = await serviceSupabase
      .from('tasks')
      .delete()
      .eq('id', id)

    if (error) throw error

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
      data: { id }
    })
  } catch (error) {
    next(error)
  }
}

/**
 * Toggle task completion status (verify user owns it)
 */
export const toggleTask = async (req, res, next) => {
  try {
    const { id } = req.params
    const userId = req.user.id
    const serviceSupabase = createAuthenticatedClient(req.token)

    // First get the current task to know its completion status and verify ownership
    const { data: task, error: getError } = await serviceSupabase
      .from('tasks')
      .select('completed, user_id')
      .eq('id', id)
      .single()

    if (getError) {
      if (getError.code === 'PGRST116') {
        return res.status(404).json({
          success: false,
          error: 'Not Found',
          message: 'Task not found'
        })
      }
      throw getError
    }

    // Verify ownership
    if (task.user_id !== userId) {
      return res.status(404).json({
        success: false,
        error: 'Not Found',
        message: 'Task not found'
      })
    }

    // Update with toggled status
    const { data, error: updateError } = await serviceSupabase
      .from('tasks')
      .update({
        completed: !task.completed,
        completed_at: !task.completed ? new Date().toISOString() : null,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single()

    if (updateError) throw updateError

    res.status(200).json({
      success: true,
      message: 'Task toggled successfully',
      data
    })
  } catch (error) {
    next(error)
  }
}

/**
 * Get task statistics for current user
 */
export const getStats = async (req, res, next) => {
  try {
    const userId = req.user.id
    const serviceSupabase = createAuthenticatedClient(req.token)

    const { data: allTasks, error: allError } = await serviceSupabase
      .from('tasks')
      .select('completed')
      .eq('user_id', userId)

    if (allError) throw allError

    const total = allTasks.length
    const completed = allTasks.filter(t => t.completed).length
    const active = total - completed

    res.status(200).json({
      success: true,
      message: 'Statistics retrieved successfully',
      data: {
        total,
        completed,
        active,
        percentage: total > 0 ? Math.round((completed / total) * 100) : 0
      }
    })
  } catch (error) {
    next(error)
  }
}
