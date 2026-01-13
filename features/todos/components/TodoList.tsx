"use client";

import { AlertCircle, Inbox } from "lucide-react";
import type { Todo } from "../types/todo.types";
import { TodoCard } from "./TodoCard";

interface TodoListProps {
  todos: Todo[];
  isLoading?: boolean;
  error?: Error | null;
  onToggleComplete: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
}

export function TodoList({
  todos,
  isLoading = false,
  error = null,
  onToggleComplete,
  onEdit,
  onDelete,
}: TodoListProps) {
  // Estado de carga
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-32 bg-muted animate-pulse rounded-lg"
          />
        ))}
      </div>
    );
  }

  // Estado de error
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
        <AlertCircle className="h-12 w-12 text-destructive mb-4" />
        <h3 className="text-lg font-semibold mb-2">Error al cargar tareas</h3>
        <p className="text-sm text-muted-foreground max-w-md">
          {error.message || "Ocurrió un error al cargar las tareas. Por favor, intenta nuevamente."}
        </p>
      </div>
    );
  }

  // Lista vacía
  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
        <Inbox className="h-16 w-16 text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold mb-2">No hay tareas</h3>
        <p className="text-sm text-muted-foreground max-w-md">
          Comienza creando tu primera tarea para organizar tu día.
        </p>
      </div>
    );
  }

  // Lista de tareas
  return (
    <div className="space-y-4">
      {todos.map((todo) => (
        <TodoCard
          key={todo.id}
          todo={todo}
          onToggleComplete={onToggleComplete}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
