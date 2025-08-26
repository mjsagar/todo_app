import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TodoList from './components/TodoList';
import AddTodoForm from './components/AddTodoForm';
import './App.css';

const API_URL = 'http://localhost:5000/api/v1/todos';

function App() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    getTodos();
  }, []);

  const getTodos = async () => {
    try {
      const res = await axios.get(API_URL);
      setTodos(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addTodo = async (todo) => {
    try {
      const res = await axios.post(API_URL, todo);
      setTodos([...todos, res.data.data]);
    } catch (err) {
      console.error(err);
    }
  };

  const updateTodo = async (id, updatedTodo) => {
    try {
      const res = await axios.put(`${API_URL}/${id}`, updatedTodo);
      setTodos(
        todos.map(todo =>
          todo._id === id ? { ...res.data.data } : todo
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTodos(todos.filter(todo => todo._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="App">
      <h1>Todo App</h1>
      <AddTodoForm onAdd={addTodo} />
      <TodoList todos={todos} onUpdate={updateTodo} onDelete={deleteTodo} />
    </div>
  );
}

export default App;
