import { useEffect, useState } from 'react';
import { todoService } from '../services/todoService';
import { Todo, TodoFormData, TodoStatus } from '../types/todo.types';

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  // Cargar todos al montar
  useEffect(() => {
    loadTodos();
  }, []);

  // Cargar todos
  const loadTodos = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await todoService.getAll();
      // Asegurar que siempre sea un array
      setTodos(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Error al cargar las tareas'));
      console.error(err);
      setTodos([]); // Asegurar que todos sea un array vacío en caso de error
    } finally {
      setIsLoading(false);
    }
  };

  // Crear tarea
  const createTodo = async (todoData: TodoFormData) => {
    try {
      const newTodo = await todoService.create(todoData);
      setTodos((prev) => [newTodo, ...prev]);
      return newTodo;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Error al crear la tarea');
      setError(error);
      throw error;
    }
  };

  // Actualizar tarea
  const updateTodo = async (id: string, updates: Partial<Todo>) => {
    try {
      const updatedTodo = await todoService.update(id, updates);
      setTodos((prev) =>
        prev.map((todo) => (todo.id === id ? updatedTodo : todo))
      );
      return updatedTodo;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Error al actualizar la tarea');
      setError(error);
      throw error;
    }
  };

  // Eliminar tarea
  const deleteTodo = async (id: string) => {
    try {
      await todoService.delete(id);
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Error al eliminar la tarea');
      setError(error);
      throw error;
    }
  };

  // Marcar como completada
  const toggleComplete = async (id: string) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;

    try {
      await todoService.toggleComplete(id, todo.status);
      setTodos((prev) =>
        prev.map((t) =>
          t.id === id
            ? { ...t, status: t.status === TodoStatus.PENDING ? TodoStatus.COMPLETED : TodoStatus.PENDING }
            : t
        )
      );
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Error al actualizar el estado');
      setError(error);
      throw error;
    }
  };

  return {
    todos,
    isLoading,
    error,
    createTodo,
    updateTodo,
    deleteTodo,
    toggleComplete,
    refetch: loadTodos,
  };
}
