import { TodoProvider } from "./context/TodoContext";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

function App() {
  return (
    <TodoProvider>
      <h1>Todo List</h1>
      <TodoInput />
      <TodoList />
    </TodoProvider>
  );
}

export default App;
