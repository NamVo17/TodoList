import { supabase, createAuthenticatedClient } from '../config/supabase.js'

/**
 * Create a subtask for a task
 * Body: { task_id: string, title: string, due_date?: string }
 */
export const createSubTask = async (req, res, next) => {
  try {
    const { id: task_id } = req.params
    const { title, due_date } = req.body
    const userId = req.user.id
    const serviceSupabase = createAuthenticatedClient(req.token)

    // Verify the task belongs to the user
    const { data: task, error: taskError } = await serviceSupabase
      .from('tasks')
      .select('user_id')
      .eq('id', task_id)
      .single()

    if (taskError || !task || task.user_id !== userId) {
      return res.status(404).json({
        success: false,
        error: 'Not Found',
        message: 'Task not found'
      })
    }

    const { data, error } = await serviceSupabase
      .from('sub_tasks')
      .insert([
        {
          task_id,
          title: title.trim(),
          due_date: due_date || null,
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
      message: 'Subtask created successfully',
      data
    })
  } catch (error) {
    next(error)
  }
}

/**
 * Update a subtask
 * Body: { title?: string, completed?: boolean, due_date?: string }
 */
export const updateSubTask = async (req, res, next) => {
  try {
    const { id } = req.params
    const { title, completed, due_date } = req.body
    const userId = req.user.id
    const serviceSupabase = createAuthenticatedClient(req.token)

    // Get the subtask and verify user owns the parent task
    const { data: subTask, error: getError } = await serviceSupabase
      .from('sub_tasks')
      .select(`
        *,
        tasks:task_id(user_id)
      `)
      .eq('id', id)
      .single()

    if (getError || !subTask || subTask.tasks.user_id !== userId) {
      return res.status(404).json({
        success: false,
        error: 'Not Found',
        message: 'Subtask not found'
      })
    }

    const updateData = {
      updated_at: new Date().toISOString()
    }

    if (title !== undefined) updateData.title = title.trim()
    if (completed !== undefined) {
      updateData.completed = completed
      updateData.completed_at = completed ? new Date().toISOString() : null
    }
    if (due_date !== undefined) updateData.due_date = due_date

    const { data, error } = await serviceSupabase
      .from('sub_tasks')
      .update(updateData)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error

    res.status(200).json({
      success: true,
      message: 'Subtask updated successfully',
      data
    })
  } catch (error) {
    next(error)
  }
}

/**
 * Delete a subtask
 */
export const deleteSubTask = async (req, res, next) => {
  try {
    const { id } = req.params
    const userId = req.user.id
    const serviceSupabase = createAuthenticatedClient(req.token)

    // Get the subtask and verify user owns the parent task
    const { data: subTask, error: getError } = await serviceSupabase
      .from('sub_tasks')
      .select(`
        *,
        tasks:task_id(user_id)
      `)
      .eq('id', id)
      .single()

    if (getError || !subTask || subTask.tasks.user_id !== userId) {
      return res.status(404).json({
        success: false,
        error: 'Not Found',
        message: 'Subtask not found'
      })
    }

    const { error } = await serviceSupabase
      .from('sub_tasks')
      .delete()
      .eq('id', id)

    if (error) throw error

    res.status(200).json({
      success: true,
      message: 'Subtask deleted successfully',
      data: { id }
    })
  } catch (error) {
    next(error)
  }
}

/**
 * Toggle subtask completion status
 */
export const toggleSubTask = async (req, res, next) => {
  try {
    const { id } = req.params
    const userId = req.user.id
    const serviceSupabase = createAuthenticatedClient(req.token)

    // Get the subtask and verify user owns the parent task
    const { data: subTask, error: getError } = await serviceSupabase
      .from('sub_tasks')
      .select(`
        *,
        tasks:task_id(user_id)
      `)
      .eq('id', id)
      .single()

    if (getError || !subTask || subTask.tasks.user_id !== userId) {
      return res.status(404).json({
        success: false,
        error: 'Not Found',
        message: 'Subtask not found'
      })
    }

    const { data, error } = await serviceSupabase
      .from('sub_tasks')
      .update({
        completed: !subTask.completed,
        completed_at: !subTask.completed ? new Date().toISOString() : null,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single()

    if (error) throw error

    res.status(200).json({
      success: true,
      message: 'Subtask toggled successfully',
      data
    })
  } catch (error) {
    next(error)
  }
}
