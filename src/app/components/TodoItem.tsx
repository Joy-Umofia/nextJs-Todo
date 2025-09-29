"use client";
import { useState } from "react";
import { Todo } from "../page";
import { Pencil, Trash2, Save } from "lucide-react"; // icon lib (install with: npm install lucide-react)

interface TodoItemProps {
  todo: Todo;
  editTodo: (id: number, newText: string) => void;
  deleteTodo: (id: number) => void;
}

export default function TodoItem({ todo, editTodo, deleteTodo }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  const handleSave = () => {
    if (newText.trim()) {
      editTodo(todo.id, newText);
      setIsEditing(false);
    }
  };

  return (
    <li className="flex items-center justify-between p-3 bg-gray-50 border rounded-lg shadow-sm hover:shadow-md transition">
      {isEditing ? (
        <input
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          className="border p-2 rounded w-full mr-3"
        />
      ) : (
        <span className="flex-grow text-gray-800">{todo.text}</span>
      )}

      <div className="flex space-x-2">
        {isEditing ? (
          <button
            onClick={handleSave}
            className="bg-green-500 text-white p-2 rounded hover:bg-green-600 transition"
          >
            <Save size={16} />
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-yellow-400 text-white p-2 rounded hover:bg-yellow-500 transition"
          >
            <Pencil size={16} />
          </button>
        )}
        <button
          onClick={() => deleteTodo(todo.id)}
          className="bg-red-500 text-white p-2 rounded hover:bg-red-600 transition"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </li>
  );
}
