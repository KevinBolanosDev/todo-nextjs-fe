"use client";

import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    AlertCircle,
    CheckCircle2,
    Circle,
    ListTodo,
    TrendingUp,
} from "lucide-react";

import type { Todo } from "../types/todo.types";
import { TodoPriority, TodoStatus } from "../types/todo.types";

interface TodoStatsProps {
  todos: Todo[];
}

interface StatCardProps {
  title: string;
  value: number | string;
  description?: string;
  icon: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

function StatCard({ title, value, description, icon, trend }: StatCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className="text-muted-foreground">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {description && (
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
        )}
        {trend && (
          <div className="flex items-center gap-1 mt-2">
            <TrendingUp
              className={`h-3 w-3 ${
                trend.isPositive ? "text-green-600" : "text-red-600"
              }`}
            />
            <span
              className={`text-xs ${
                trend.isPositive ? "text-green-600" : "text-red-600"
              }`}
            >
              {trend.value}% vs. semana anterior
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function TodoStats({ todos }: TodoStatsProps) {
  // Calcular estadísticas
  const totalTodos = todos.length;
  const completedTodos = todos.filter(
    (todo) => todo.status === TodoStatus.COMPLETED
  ).length;
  const pendingTodos = totalTodos - completedTodos;

  const completionRate =
    totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0;

  // Tareas vencidas (overdue)
  const overdueTodos = todos.filter(
    (todo) =>
      todo.dueDate &&
      new Date(todo.dueDate) < new Date() &&
      todo.status === TodoStatus.PENDING
  ).length;

  // Tareas por prioridad
  const highPriorityTodos = todos.filter(
    (todo) =>
      todo.priority === TodoPriority.HIGH &&
      todo.status === TodoStatus.PENDING
  ).length;

  const mediumPriorityTodos = todos.filter(
    (todo) =>
      todo.priority === TodoPriority.MEDIUM &&
      todo.status === TodoStatus.PENDING
  ).length;

  const lowPriorityTodos = todos.filter(
    (todo) =>
      todo.priority === TodoPriority.LOW &&
      todo.status === TodoStatus.PENDING
  ).length;

  // Tareas próximas a vencer (próximos 3 días)
  const upcomingTodos = todos.filter((todo) => {
    if (!todo.dueDate || todo.status === TodoStatus.COMPLETED) return false;
    const dueDate = new Date(todo.dueDate);
    const today = new Date();
    const threeDaysFromNow = new Date();
    threeDaysFromNow.setDate(today.getDate() + 3);
    return dueDate >= today && dueDate <= threeDaysFromNow;
  }).length;

  return (
    <div className="space-y-4">
      {/* Estadísticas principales */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total de Tareas"
          value={totalTodos}
          description="Tareas en el sistema"
          icon={<ListTodo className="h-4 w-4" />}
        />

        <StatCard
          title="Completadas"
          value={completedTodos}
          description={`${completionRate}% de tasa de finalización`}
          icon={<CheckCircle2 className="h-4 w-4 text-green-600" />}
        />

        <StatCard
          title="Pendientes"
          value={pendingTodos}
          description="Tareas por hacer"
          icon={<Circle className="h-4 w-4 text-blue-600" />}
        />

        <StatCard
          title="Vencidas"
          value={overdueTodos}
          description="Requieren atención inmediata"
          icon={<AlertCircle className="h-4 w-4 text-red-600" />}
        />
      </div>

      {/* Desglose por prioridad y próximas tareas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Tareas por prioridad */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Tareas Pendientes por Prioridad</CardTitle>
            <CardDescription>
              Distribución de tareas según su importancia
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-red-500" />
                <span className="text-sm">Alta prioridad</span>
              </div>
              <Badge variant="destructive">{highPriorityTodos}</Badge>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-yellow-500" />
                <span className="text-sm">Media prioridad</span>
              </div>
              <Badge variant="default">{mediumPriorityTodos}</Badge>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-green-500" />
                <span className="text-sm">Baja prioridad</span>
              </div>
              <Badge variant="secondary">{lowPriorityTodos}</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Próximas tareas */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Resumen de Fechas</CardTitle>
            <CardDescription>
              Estado de las tareas según sus fechas de vencimiento
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">📅 Próximas a vencer (3 días)</span>
              <Badge variant="outline">{upcomingTodos}</Badge>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm">⚠️ Vencidas</span>
              <Badge variant="destructive">{overdueTodos}</Badge>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm">✅ Completadas a tiempo</span>
              <Badge variant="secondary">{completedTodos}</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Barra de progreso visual */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Progreso General</CardTitle>
          <CardDescription>
            {completedTodos} de {totalTodos} tareas completadas
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="w-full bg-secondary rounded-full h-4 overflow-hidden">
            <div
              className="bg-primary h-full transition-all duration-500 ease-in-out flex items-center justify-end px-2"
              style={{ width: `${completionRate}%` }}
            >
              {completionRate > 10 && (
                <span className="text-xs font-medium text-primary-foreground">
                  {completionRate}%
                </span>
              )}
            </div>
          </div>
          <div className="flex justify-between mt-2 text-xs text-muted-foreground">
            <span>{completedTodos} completadas</span>
            <span>{pendingTodos} pendientes</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
