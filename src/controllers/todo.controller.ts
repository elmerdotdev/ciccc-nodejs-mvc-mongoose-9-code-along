import { Request, Response } from 'express'
import { ITodo } from '../models/todo.model'
import todoService from '../services/todo.service'
import userService from '../services/user.service'

// Get all todos
const getAllTodos = async (req: Request, res: Response) => {
  try {
    const todos = await todoService.getAll()
    res.status(200).json(todos)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Server error" })
  }
}

// Get todo by id
const getTodoById = async (req: Request<{ id: string }>, res: Response) => {
  try {
    const todo = await todoService.getById(req.params.id)
    if (!todo) {
      res.status(404).json({ message: "Todo not found" })
      return
    }
    res.status(200).json(todo)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Server error" })
  }
}

// Get all todos by user
const getTodosByUserId = async (req: Request<{ userid: string }>, res: Response) => {
  try {
    const todos = await todoService.getByUserId(req.params.userid)
    res.status(200).json(todos)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Server error" })
  }
}

// Add todo
const addTodo = async (req: Request<{}, ITodo>, res: Response) => {
  const { task, completed, userId } = req.body
  try {
    const newTodo = await todoService.add({
      task,
      completed,
      userId
    })
    if (!newTodo) {
      res.status(500).json({ message: "Unable to add todo" })
      return
    }
    res.status(201).json(newTodo)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Server error" })
  }
}

// Update todo by id
const updateTodoById = async (req: Request<{ id: string }, Partial<ITodo>>, res: Response) => {
  const { task, completed } = req.body
  try {
    const updatedTodo = await todoService.update(req.params.id, {
      task,
      completed
    })
    if (!updatedTodo) {
      res.status(500).json({ message: "Unable to add todo!" })
      return
    }
    res.status(200).json(updatedTodo)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Server error" })
  }
}

// Delete todo by id
const deleteTodoById = async (req: Request<{ id: string }>, res: Response) => {
  try {
    const deletedTodo = await todoService.remove(req.params.id)
    if (!deletedTodo) {
      res.status(500).json({ message: "Unable to delete todo!" })
      return
    }
    res.status(200).json(deletedTodo)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Server error" })
  }
}

export default {
  getAllTodos,
  getTodoById,
  getTodosByUserId,
  addTodo,
  updateTodoById,
  deleteTodoById
}