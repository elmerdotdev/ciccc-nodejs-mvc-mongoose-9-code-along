import { Todo, ITodo } from '../models/todo.model'

// Get all todos
const getAll = async () => {
  return await Todo.find().populate('userId')
}

// Get todo by id
const getById = async (id: string) => {
  return await Todo.findById(id).populate('userId')
}

// Get todos by user
const getByUserId = async (userid: string) => {
  return await Todo.find({
    userId: userid
  })
}

// Add todo
const add = async (newTodo: Partial<ITodo>) => {
  return await Todo.create(newTodo)
}

// Update todo by id
const update = async (id: string, data: Partial<ITodo>) => {
  return await Todo.findByIdAndUpdate(id, data, {
    new: true
  }).populate('userId')
}

// Delete todo by id
const remove = async (id: string) => {
  return await Todo.findByIdAndDelete(id)
}

export default {
  getAll,
  getById,
  getByUserId,
  add,
  update,
  remove
}