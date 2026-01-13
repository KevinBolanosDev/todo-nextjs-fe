"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Filter, Search, X } from "lucide-react";

import { categoryOptionsFilters, priorityOptionsFilters, statusOptionsFilters } from "../constants/config";
import type { TodoFilters as TodoFiltersType } from "../types/todo.types";
import { TodoCategory, TodoPriority, TodoStatus } from "../types/todo.types";

interface TodoFiltersProps {
  filters: TodoFiltersType;
  onFilterChange: (filters: Partial<TodoFiltersType>) => void;
  onClearFilters: () => void;
  resultsCount: number;
}

export function TodoFilters({
  filters,
  onFilterChange,
  onClearFilters,
  resultsCount,
}: TodoFiltersProps) {
  const hasActiveFilters =
    filters.status ||
    filters.category ||
    filters.priority ||
    (filters.search && filters.search.length > 0);

  const activeFiltersCount = [
    filters.status,
    filters.category,
    filters.priority,
    filters.search,
  ].filter(Boolean).length;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            <div>
              <CardTitle className="text-lg">Filtros</CardTitle>
              <CardDescription>
                {resultsCount} {resultsCount === 1 ? "tarea encontrada" : "tareas encontradas"}
              </CardDescription>
            </div>
          </div>

          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              className="h-8 text-muted-foreground"
            >
              <X className="h-4 w-4 mr-1" />
              Limpiar
              {activeFiltersCount > 0 && (
                <Badge variant="secondary" className="ml-2 h-5 w-5 p-0 flex items-center justify-center">
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Búsqueda por texto */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar tareas..."
            value={filters.search || ""}
            onChange={(e) => onFilterChange({ search: e.target.value })}
            className="pl-9"
          />
        </div>

        {/* Filtros en grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Estado */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">
              Estado
            </label>
            <Select
              value={filters.status || "all"}
              onValueChange={(value) =>
                onFilterChange({
                  status: value === "all" ? undefined : (value as TodoStatus),
                })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {statusOptionsFilters.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Categoría */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">
              Categoría
            </label>
            <Select
              value={filters.category || "all"}
              onValueChange={(value) =>
                onFilterChange({
                  category:
                    value === "all" ? undefined : (value as TodoCategory),
                })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categoryOptionsFilters.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Prioridad */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">
              Prioridad
            </label>
            <Select
              value={filters.priority || "all"}
              onValueChange={(value) =>
                onFilterChange({
                  priority:
                    value === "all" ? undefined : (value as TodoPriority),
                })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {priorityOptionsFilters.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Filtros activos */}
        {hasActiveFilters && (
          <div className="flex flex-wrap gap-2 pt-2 border-t">
            {filters.status && (
              <Badge variant="secondary" className="gap-1">
                Estado: {statusOptionsFilters.find(o => o.value === filters.status)?.label}
                <button
                  onClick={() => onFilterChange({ status: undefined })}
                  className="ml-1 hover:text-destructive"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}

            {filters.category && (
              <Badge variant="secondary" className="gap-1">
                {categoryOptionsFilters.find(o => o.value === filters.category)?.label}
                <button
                  onClick={() => onFilterChange({ category: undefined })}
                  className="ml-1 hover:text-destructive"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}

            {filters.priority && (
              <Badge variant="secondary" className="gap-1">
                {priorityOptionsFilters.find(o => o.value === filters.priority)?.label}
                <button
                  onClick={() => onFilterChange({ priority: undefined })}
                  className="ml-1 hover:text-destructive"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}

            {filters.search && (
              <Badge variant="secondary" className="gap-1">
                Búsqueda: &quot;{filters.search}&quot;
                <button
                  onClick={() => onFilterChange({ search: undefined })}
                  className="ml-1 hover:text-destructive"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
