import { useMemo, useState } from 'react';
import { Todo, TodoFilters } from '../types/todo.types';

export function useTodoFilters(todos: Todo[]) {
  const [filters, setFilters] = useState<TodoFilters>({});

  const filteredTodos = useMemo(() => {
    // Validar que todos sea un array
    if (!Array.isArray(todos)) {
      console.error('useTodoFilters: todos no es un array:', todos);
      return [];
    }

    return todos.filter((todo) => {
      // Filtro por estado
      if (filters.status && todo.status !== filters.status) {
        return false;
      }

      // Filtro por categoría
      if (filters.category && todo.category !== filters.category) {
        return false;
      }

      // Filtro por prioridad
      if (filters.priority && todo.priority !== filters.priority) {
        return false;
      }

      // Búsqueda por texto
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        return (
          todo.title.toLowerCase().includes(searchLower) ||
          todo.description?.toLowerCase().includes(searchLower)
        );
      }

      return true;
    });
  }, [todos, filters]);

  const setFilter = <K extends keyof TodoFilters>(key: K, value: TodoFilters[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({});
  };

  return {
    filters,
    filteredTodos,
    setFilter,
    clearFilters,
  };
}
