import { useTodoContext } from "../context/TodoContext";

export default function TodoList() {
  const { todos, toggleTodo, deleteTodo } = useTodoContext();

  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id} onClick={() => toggleTodo(todo.id)} style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
          {todo.text}
          <button onClick={() => deleteTodo(todo.id)}>X</button>
        </li>
      ))}
    </ul>
  );
}
