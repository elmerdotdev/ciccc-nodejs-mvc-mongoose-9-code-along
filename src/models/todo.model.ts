import mongoose, { Schema, Document } from "mongoose";

export interface ITodo extends Document {
  task: string,
  completed: boolean,
  userId: mongoose.Types.ObjectId
}

const TodoSchema: Schema = new Schema({
  task: { type: String, required: true },
  completed: { type: Boolean, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "User" }
}, {
  timestamps: true
})

export const Todo = mongoose.model<ITodo>('Todo', TodoSchema)