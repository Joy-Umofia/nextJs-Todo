"use client";
import TodoItem from "./TodoItem";
import { Todo } from "../page";

interface TodoListProps {
  todos: Todo[];
  editTodo: (id: number, newText: string) => void;
  deleteTodo: (id: number) => void;
}

export default function TodoList({ todos, editTodo, deleteTodo }: TodoListProps) {
  if (todos.length === 0) {
    return <p className="text-center text-gray-500 mt-6">🚀 No todos yet. Start adding some!</p>;
  }

  return (
    <ul className="space-y-3">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          editTodo={editTodo}
          deleteTodo={deleteTodo}
        />
      ))}
    </ul>
  );
}
