import { z } from 'zod';
import { TodoCategory, TodoPriority } from '../types/todo.types';

export const todoSchema = z.object({
  title: z.string()
    .min(3, 'El título debe tener al menos 3 caracteres')
    .max(100, 'El título no puede exceder 100 caracteres'),

  description: z.string()
    .max(500, 'La descripción no puede exceder 500 caracteres')
    .optional(),

  category: z.enum([
    TodoCategory.WORK,
    TodoCategory.PERSONAL,
    TodoCategory.URGENT,
    TodoCategory.SHOPPING,
    TodoCategory.HEALTH
  ], {
    message: 'Debes seleccionar una categoría válida'
  }),

  priority: z.enum([
    TodoPriority.LOW,
    TodoPriority.MEDIUM,
    TodoPriority.HIGH
  ], {
    message: 'Debes seleccionar una prioridad válida'
  }),

  dueDate: z.date()
    .min(new Date(), 'La fecha debe ser futura')
    .optional(),

  userEmail: z.email('Email inválido').optional(),
});
