import React from 'react';

const TodoItem = ({ todo, onUpdate, onDelete }) => {
  const handleToggle = () => {
    onUpdate(todo._id, { ...todo, completed: !todo.completed });
  };

  const handleDelete = () => {
    onDelete(todo._id);
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <span onClick={handleToggle}>{todo.text}</span>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
};

export default TodoItem;
