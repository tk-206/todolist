import { useState } from "react";
import { useTodos } from "../hooks/useTodos";

export default function TodoInput() {
  const [input, setInput] = useState("");
  const { addTodo } = useTodos();

  const handleSubmit = () => {
    if (!input.trim()) return

    addTodo(input)
    setInput("")
  };

  return (
    <div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="할 일을 입력하세요"
      />
      <button onClick={handleSubmit}>추가</button>
    </div>
  );
}
