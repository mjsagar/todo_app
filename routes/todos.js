const express = require('express');
const router = express.Router();
const {
  getTodos,
  addTodo,
  updateTodo,
  deleteTodo,
} = require('../controllers/todos');

router
  .route('/')
  .get(getTodos)
  .post(addTodo);

router
  .route('/:id')
  .put(updateTodo)
  .delete(deleteTodo);

module.exports = router;
