import { createContext, useContext } from "react";
import { useTodos } from "../hooks/useTodos";

const TodoContext = createContext();

export function TodoProvider({ children }) {
  const todoLogic = useTodos();
  return (
    <TodoContext.Provider value={todoLogic}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodoContext() {
  return useContext(TodoContext);
}
