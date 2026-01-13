import { useMemo, useState } from 'react';
import { Todo, TodoFilters, TodoStatus } from '../types/todo.types';

export function useTodoFilters(todos: Todo[]) {
  const [filters, setFilters] = useState<TodoFilters>({});

  const filteredTodos = useMemo(() => {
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

  const updateFilter = (key: keyof TodoFilters, value: string | TodoStatus) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({});
  };

  return {
    filters,
    filteredTodos,
    updateFilter,
    clearFilters,
  };
}
