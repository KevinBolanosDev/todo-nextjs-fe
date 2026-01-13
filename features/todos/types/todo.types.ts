export enum TodoPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high'
}

export enum TodoCategory {
  WORK = 'work',
  PERSONAL = 'personal',
  URGENT = 'urgent',
  SHOPPING = 'shopping',
  HEALTH = 'health'
}

export enum TodoStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed'
}

export interface Todo {
  id: string;
  title: string;
  description?: string;
  category: TodoCategory;
  priority: TodoPriority;
  status: TodoStatus;
  dueDate?: Date;
  reminderSent?: boolean;
  userEmail?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface TodoFormData {
  title: string;
  description?: string;
  category: TodoCategory;
  priority: TodoPriority;
  dueDate?: Date;
  userEmail?: string;
}

export interface TodoFilters {
  status?: TodoStatus;
  category?: TodoCategory;
  priority?: TodoPriority;
  search?: string;
}
