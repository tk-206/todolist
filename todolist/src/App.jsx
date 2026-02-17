import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

let todos = []

function App() {
  const [todos, setTodos] = useState([])

  return (
    <>
      <div>
        <h1>Todo List</h1>
        <input type="text" id="todoInput" placeholder="Enter a todo item" />
        <button onClick={() => addTodo(document.getElementById('todoInput').value)}>Add Todo</button>
        <ul>
          {todos.map((todo, index) => (
            <li key={index}>{todo}</li>
          ))}
        </ul>
      </div>
    </>
  )
}

function addTodo(text) {
  todos.push(text)
  console.log(todos)
}
export default App
