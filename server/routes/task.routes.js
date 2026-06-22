import express from 'express'
import { addTask, deleteTask, readTasks, updateTask } from '../controllers/tasks.controller.js'

const router = express.Router()

router.post('/tasks', addTask)
router.get('/tasks', readTasks)
router.put('/tasks/:id', updateTask)
router.delete('/tasks/:id', deleteTask)

export default router;