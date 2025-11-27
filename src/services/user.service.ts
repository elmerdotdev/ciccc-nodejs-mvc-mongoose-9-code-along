import { IUser, User } from '../models/user.model'

// Get all users
const getAll = async () => {
  return await User.find()
}

// Get user by id
const getById = async (id: string) => {
  return await User.findById(id)
}

// Get user/s by firstname
const getByFirstname = async (firstname: string) => {
  return await User.find({
    firstname: {
      $regex: firstname,
      $options: 'i' // ignore casing
    }
  })
}

// Add new user
const add = async (newUser: Partial<IUser>) => {
  return await User.create(newUser)
}

// Update user
const update = async (id: string, data: Partial<IUser>) => {
  return await User.findByIdAndUpdate(id, data, {
    new: true // return the updated data
  })
}

// Delete user
const remove = async (id: string) => {
  return await User.findByIdAndDelete(id)
}

export default {
  getAll,
  getById,
  getByFirstname,
  add,
  update,
  remove
}