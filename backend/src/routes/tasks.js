import express from 'express'
import * as taskController from '../controllers/taskController.js'
import * as subTaskController from '../controllers/subTaskController.js'
import { extractUserFromToken } from '../middlewares/auth.js'
import { validateTask, validateTaskId } from '../middlewares/validation.js'

const router = express.Router()

/**
 * Task Routes
 * All routes require authentication
 */

// Apply auth middleware to all routes
router.use(extractUserFromToken)

// GET all tasks or filtered by status
router.get('/', taskController.getTasks)

// GET task statistics
router.get('/stats', taskController.getStats)

// POST create new task
router.post('/', validateTask, taskController.createTask)

/**
 * SubTask Routes (must come before /:id routes to match correctly)
 */

// POST create subtask
router.post('/:id/subtasks', subTaskController.createSubTask)

// PUT update subtask
router.put('/subtasks/:id', subTaskController.updateSubTask)

// PATCH toggle subtask
router.patch('/subtasks/:id/toggle', subTaskController.toggleSubTask)

// DELETE subtask
router.delete('/subtasks/:id', subTaskController.deleteSubTask)

// GET single task by ID with subtasks
router.get('/:id', validateTaskId, taskController.getTaskById)

// PUT update task
router.put('/:id', validateTaskId, taskController.updateTask)

// PATCH toggle task completion
router.patch('/:id/toggle', validateTaskId, taskController.toggleTask)

// DELETE remove task
router.delete('/:id', validateTaskId, taskController.deleteTask)

export default router
