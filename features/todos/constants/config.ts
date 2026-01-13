import { TodoCategory, TodoPriority, TodoStatus } from "../types/todo.types";

// para Badge en TodoCard
export const priorityConfig = {
  [TodoPriority.HIGH]: {
    label: "Alta",
    variant: "destructive" as const,
    color: "text-red-600",
  },
  [TodoPriority.MEDIUM]: {
    label: "Media",
    variant: "default" as const,
    color: "text-yellow-600",
  },
  [TodoPriority.LOW]: {
    label: "Baja",
    variant: "secondary" as const,
    color: "text-green-600",
  },
};

export const categoryConfig = {
  [TodoCategory.WORK]: { label: "Trabajo", emoji: "💼" },
  [TodoCategory.PERSONAL]: { label: "Personal", emoji: "👤" },
  [TodoCategory.URGENT]: { label: "Urgente", emoji: "🚨" },
  [TodoCategory.SHOPPING]: { label: "Compras", emoji: "🛒" },
  [TodoCategory.HEALTH]: { label: "Salud", emoji: "❤️" },
};

// para formulario de TodoForm
export const categoryOptionsForm = [
  { value: TodoCategory.WORK, label: "💼 Trabajo", emoji: "💼" },
  { value: TodoCategory.PERSONAL, label: "👤 Personal", emoji: "👤" },
  { value: TodoCategory.URGENT, label: "🚨 Urgente", emoji: "🚨" },
  { value: TodoCategory.SHOPPING, label: "🛒 Compras", emoji: "🛒" },
  { value: TodoCategory.HEALTH, label: "❤️ Salud", emoji: "❤️" },
];

export const priorityOptionsForm = [
  { value: TodoPriority.LOW, label: "Baja", color: "text-green-600" },
  { value: TodoPriority.MEDIUM, label: "Media", color: "text-yellow-600" },
  { value: TodoPriority.HIGH, label: "Alta", color: "text-red-600" },
];

// para filtros en TodoFilters
export const statusOptionsFilters = [
  { value: "all", label: "Todas" },
  { value: TodoStatus.PENDING, label: "⏳ Pendientes" },
  { value: TodoStatus.COMPLETED, label: "✅ Completadas" },
];

export const categoryOptionsFilters = [
  { value: "all", label: "Todas las categorías" },
  { value: TodoCategory.WORK, label: "💼 Trabajo" },
  { value: TodoCategory.PERSONAL, label: "👤 Personal" },
  { value: TodoCategory.URGENT, label: "🚨 Urgente" },
  { value: TodoCategory.SHOPPING, label: "🛒 Compras" },
  { value: TodoCategory.HEALTH, label: "❤️ Salud" },
];

export const priorityOptionsFilters = [
  { value: "all", label: "Todas las prioridades" },
  { value: TodoPriority.HIGH, label: "🔴 Alta" },
  { value: TodoPriority.MEDIUM, label: "🟡 Media" },
  { value: TodoPriority.LOW, label: "🟢 Baja" },
];
