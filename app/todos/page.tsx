"use client";

import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useState } from "react";

import {
  TodoFilters,
  TodoForm,
  TodoList,
  TodoStats,
} from "@/features/todos/components";
import { useTodoFilters } from "@/features/todos/hooks/useTodoFilters";
import { useTodos } from "@/features/todos/hooks/useTodos";
import type { Todo, TodoFormData } from "@/features/todos/types/todo.types";

export default function TodosPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | undefined>(undefined);

  const {
    todos,
    isLoading,
    error,
    createTodo,
    updateTodo,
    deleteTodo,
    toggleComplete,
  } = useTodos();

  const { filters, filteredTodos, setFilter, clearFilters } =
    useTodoFilters(todos);

  const handleCreateTodo = async (data: TodoFormData) => {
    await createTodo(data);
  };

  const handleUpdateTodo = async (data: TodoFormData) => {
    if (editingTodo) {
      await updateTodo(editingTodo.id, data);
      setEditingTodo(undefined);
    }
  };

  const handleEditTodo = (todo: Todo) => {
    setEditingTodo(todo);
    setShowForm(true);
  };

  const handleDeleteTodo = async (id: string) => {
    await deleteTodo(id);
  };

  const handleToggleComplete = async (id: string) => {
    await toggleComplete(id);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingTodo(undefined);
  };

  const handleFilterChange = (newFilters: Partial<typeof filters>) => {
    Object.entries(newFilters).forEach(([key, value]) => {
      setFilter(key as keyof typeof filters, value);
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-950 dark:to-black">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Mis Tareas
            </h1>
            <p className="text-muted-foreground mt-1">
              Organiza y gestiona tus actividades diarias
            </p>
          </div>

          <Button onClick={() => setShowForm(true)} size="lg" className="gap-2">
            <Plus className="h-5 w-5" />
            Nueva Tarea
          </Button>
        </div>

        {/* Estadísticas */}
        <div className="mb-6">
          <TodoStats todos={todos} />
        </div>

        {/* Filtros */}
        <div className="mb-6">
          <TodoFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={clearFilters}
            resultsCount={filteredTodos.length}
          />
        </div>

        {/* Lista de Tareas */}
        <TodoList
          todos={filteredTodos}
          isLoading={isLoading}
          error={error}
          onToggleComplete={handleToggleComplete}
          onEdit={handleEditTodo}
          onDelete={handleDeleteTodo}
        />

        {/* Formulario de Crear/Editar */}
        <TodoForm
          open={showForm}
          onOpenChange={(open) => {
            if (!open) handleCloseForm();
          }}
          onSubmit={editingTodo ? handleUpdateTodo : handleCreateTodo}
          initialData={editingTodo}
          mode={editingTodo ? "edit" : "create"}
        />
      </div>
    </div>
  );
}
