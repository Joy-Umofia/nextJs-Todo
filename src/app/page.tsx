"use client";
import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

export interface Todo {
  id: number;
  text: string;
}

export default function Page() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [error, setError] = useState<string>("");
  const [currentPage, setCurrentPage] = useState(1);

  const TODOS_PER_PAGE = 5;

  // Add Todo
  const addTodo = (text: string) => {
    if (!text.trim()) {
      setError("⚠️ Todo cannot be empty!");
      return;
    }
    setError("");
    const newTodo: Todo = { id: Date.now(), text };
    setTodos([newTodo, ...todos]);
    setCurrentPage(1);
  };

  // Edit Todo
  const editTodo = (id: number, newText: string) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text: newText } : todo))
    );
  };

  // Delete Todo
  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  // Pagination
  const indexOfLast = currentPage * TODOS_PER_PAGE;
  const indexOfFirst = indexOfLast - TODOS_PER_PAGE;
  const currentTodos = todos.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(todos.length / TODOS_PER_PAGE);

  return (
    <main className="min-h-screen bg-gray-100 p-6 flex justify-center items-start">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-lg p-6">
        <h1 className="text-3xl font-bold mb-6 text-center text-blue-600">
          ✅ Next.js Todo App
        </h1>

        <TodoForm addTodo={addTodo} error={error} />

        <TodoList todos={currentTodos} editTodo={editTodo} deleteTodo={deleteTodo} />

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-6 space-x-2">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i + 1}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  currentPage === i + 1
                    ? "bg-blue-600 text-white shadow-md"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
