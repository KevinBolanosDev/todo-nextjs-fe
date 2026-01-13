import { useEffect, useState } from 'react';
import { todoService } from '../services/todoService';
import { Todo, TodoFormData, TodoStatus } from '../types/todo.types';

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
      setTodos(data);
    } catch (err) {
      setError('Error al cargar las tareas');
      console.error(err);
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
      setError('Error al crear la tarea');
      throw err;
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
      setError('Error al actualizar la tarea');
      throw err;
    }
  };

  // Eliminar tarea
  const deleteTodo = async (id: string) => {
    try {
      await todoService.delete(id);
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    } catch (err) {
      setError('Error al eliminar la tarea');
      throw err;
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
            ? { ...t, status: t.status === TodoStatus.PENDING ? TodoStatus.COMPLETED : TodoStatus.IN_PROGRESS }
            : t
        )
      );
    } catch (err) {
      setError('Error al actualizar el estado');
      throw err;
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
