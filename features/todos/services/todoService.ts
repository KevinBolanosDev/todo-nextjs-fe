import api from '@/lib/api';
import axios from 'axios';
import { Todo, TodoFormData, TodoStatus } from '../types/todo.types';

export const todoService = {
  // Obtener todas las tareas
  getAll: async (): Promise<Todo[]> => {
    try {
      const { data } = await api.get<Todo[]>('/todos');

      // Validar que la respuesta sea un array de tareas
      if (!Array.isArray(data)) {
        console.error('La API no devolvió un array:', data);
        // Si la API devuelve { data: [...] }, extraer el array
        if (data && typeof data === 'object' && 'data' in data) {
          return (data as { data: Todo[] }).data;
        }
        return [];
      }

      return data;
    } catch (error) {
      console.error('Error fetching todos:', error);
      return [];
    }
  },

  // Obtener una tarea por ID
  getById: async (id: string): Promise<Todo> => {
    const { data } = await api.get<Todo>(`/todos/${id}`);
    return data;
  },

  // Crear tarea
  create: async (todo: TodoFormData): Promise<Todo> => {
    const { data } = await api.post<Todo>('/todos', {
      ...todo,
      status: 'pending',
      reminderSent: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    // Notificar a n8n sobre nueva tarea con fecha de vencimiento
    if (todo.dueDate) {
      await notifyN8n(data);
    }

    return data;
  },

  // Actualizar tarea
  update: async (id: string, updates: Partial<Todo>): Promise<Todo> => {
    const { data } = await api.patch<Todo>(`/todos/${id}`, {
      ...updates,
      updatedAt: new Date(),
    });
    return data;
  },

  // Eliminar tarea
  delete: async (id: string): Promise<void> => {
    await api.delete(`/todos/${id}`);
  },

  // Marcar como completada
  toggleComplete: async (id: string, currentStatus: string): Promise<Todo> => {
    const newStatus = currentStatus === TodoStatus.PENDING ? TodoStatus.COMPLETED : TodoStatus.PENDING;
    return await todoService.update(id, { status: newStatus });
  },
};

// Función auxiliar para notificar a n8n
async function notifyN8n(todo: Todo) {
  try {
    await axios.post(process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL || '', {
      todoId: todo.id,
      title: todo.title,
      dueDate: todo.dueDate,
      priority: todo.priority,
      userEmail: todo.userEmail,
    });
  } catch (error) {
    console.error('Error notifying n8n:', error);
  }
}
