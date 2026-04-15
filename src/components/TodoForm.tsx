import { useState } from "react";

interface Props {
  addTodo: (text: string) => void;
}

const TodoForm = ({ addTodo }: Props) => {
  const [text, setText] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    addTodo(text);
    setText("");
  };

  return (
    <form action="" onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        placeholder="Enter a task..."
        className="flex-1 border p-2 rounded"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Add
      </button>
    </form>
  );
};

export default TodoForm;
