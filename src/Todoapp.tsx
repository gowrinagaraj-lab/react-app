import React, { useState, useRef, type FormEvent, useEffect } from 'react';
import type { Todo } from './types';


const TodoApp: React.FC = () => {
const [todos, setTodos] = useState<Todo[]>(() => {
  const saved = localStorage.getItem('my-todo-list');
  return saved ? JSON.parse(saved) : [];
});
  const [input, setInput] = useState<string>('');
  
  // Using useRef to focus the input after adding a task
  const inputRef = useRef<HTMLInputElement>(null);

  const addTodo = (e: any) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newTodo: Todo = {
      id: Date.now(),
      text: input,
      isCompleted: false,
    };

    setTodos([...todos, newTodo]);
    setInput('');
    inputRef.current?.focus();
  };

  const toggleTodo = (id: number): void => {
 let dd=   todos.map(todo => 
       {
        console.log(todo.id, todo.isCompleted);
       return todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
    }
    )
    setTodos(dd);
  };

  const deleteTodo = (id: number): void => {
    console.log(todos.filter(todo => todo.id !== id))
    setTodos(todos.filter(todo => todo.id !== id));
  };
// 1. Load data from LocalStorage on mount
useEffect(() => {
  const savedTodos = localStorage.getItem('my-todo-list');
  if (savedTodos) {
    setTodos(JSON.parse(savedTodos)); // Convert string back to array
  }
}, []); // Empty dependency array means this runs ONLY once

// 2. Save data to LocalStorage whenever 'todos' changes
useEffect(() => {
  localStorage.setItem('my-todo-list', JSON.stringify(todos));
}, [todos]); // This runs every time the todos array is updated
  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-xl">
      <h1 className="text-2xl font-bold mb-4 text-center">TypeScript Tasks</h1>
      
      <form onSubmit={addTodo} className="flex gap-2 mb-6">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="What needs to be done?"
          className="flex-1 border rounded px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button 
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Add
        </button>
      </form>

      <ul className="space-y-3">
        {todos.map(todo => (
          <li 
            key={todo.id}
            className="flex items-center justify-between p-3 border rounded hover:bg-gray-50"
          >
            <div className="flex items-center gap-3">
              <input 
                type="checkbox" 
                checked={todo.isCompleted} 
                onChange={() => toggleTodo(todo.id)}
                className="w-4 h-4"
              />
              <span className={todo.isCompleted ? "line-through text-gray-400" : ""}>
                {todo.text}
              </span>
            </div>
            <button 
              onClick={() => deleteTodo(todo.id)}
              className="text-red-500 hover:text-red-700 font-bold"
            >
              &times;
            </button>
          </li>
        ))}
      </ul>

      {todos.length > 0 && (
        <p className="mt-4 text-sm text-gray-500 text-center">
          {todos.filter(t => !t.isCompleted).length} items remaining
        </p>
      )}
    </div>
  );
};

export default TodoApp;