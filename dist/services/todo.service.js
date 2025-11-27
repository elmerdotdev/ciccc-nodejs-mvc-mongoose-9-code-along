"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const todo_model_1 = require("../models/todo.model");
// Get all todos
const getAll = () => __awaiter(void 0, void 0, void 0, function* () {
    return yield todo_model_1.Todo.find().populate('userId');
});
// Get todo by id
const getById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return yield todo_model_1.Todo.findById(id).populate('userId');
});
// Get todos by user
const getByUserId = (userid) => __awaiter(void 0, void 0, void 0, function* () {
    return yield todo_model_1.Todo.find({
        userId: userid
    });
});
// Add todo
const add = (newTodo) => __awaiter(void 0, void 0, void 0, function* () {
    return yield todo_model_1.Todo.create(newTodo);
});
// Update todo by id
const update = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    return yield todo_model_1.Todo.findByIdAndUpdate(id, data, {
        new: true
    }).populate('userId');
});
// Delete todo by id
const remove = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return yield todo_model_1.Todo.findByIdAndDelete(id);
});
exports.default = {
    getAll,
    getById,
    getByUserId,
    add,
    update,
    remove
};
