import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { useTodos } from './useTodos'
import './App.css'



function App() {
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos();
  const [input, setInput] = useState("");

  return (
    <>
      <div>
        <h1>Todo List</h1>
        <input placeholder="Enter a todo item" value={input} onChange={(e) => setInput(e.target.value)} />
        <button onClick={() => addTodo(input)}>Add Todo</button>
        <ul>
          {todos.map(todo => (
            <li key={todo.id} onClick={() => toggleTodo(todo.id)} style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>{todo.text}<button onClick={() => deleteTodo(todo.id)}>X</button></li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default App
