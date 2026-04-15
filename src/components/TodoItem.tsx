import { useState } from "react";
import type { Todo } from "../types/Todo";

interface Props {
  todo: Todo;
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
  editTodo: (id: number, newText: string) => void;
}

const TodoItem = ({ todo, toggleTodo, deleteTodo, editTodo }: Props) => {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [newText, setNewText] = useState<string>(todo.text);

  const handleEdit = () => {
    editTodo(todo.id, newText);
    setIsEditing(false);
  };

  return (
    <div className="flex justify-between items-center bg-white p-3 rounded shadow">
      {isEditing ? (
        <input
          type="text"
          className="border p-1 rounded flex-1 mr-2"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
        />
      ) : (
        <span
          onClick={() => toggleTodo(todo.id)}
          className={`flex-1 cursor-pointer ${todo.completed ? "line-through text-gray-400" : ""}`}
        >
          {todo.text}
        </span>
      )}
      {isEditing ? (
        <button
          className="bg-green-500 text-white px-2 py-1 rounded mr-2"
          onClick={handleEdit}
        >
          Save
        </button>
      ) : (
        <button
          className="bg-yellow-500 text-white px-2 py-1 rounded mr-2"
          onClick={() => setIsEditing(true)}
        >
          Edit
        </button>
      )}
      <button
        onClick={() => deleteTodo(todo.id)}
        className="bg-red-500 text-white px-2 py-1 rouned"
      >
        Delete
      </button>
    </div>
  );
};

export default TodoItem;
