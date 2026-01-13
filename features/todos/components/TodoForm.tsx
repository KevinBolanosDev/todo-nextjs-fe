"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { CalendarIcon, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { useState } from "react";
import { categoryOptionsForm, priorityOptionsForm } from "../constants/config";
import { todoSchema } from "../schemas/todo.schema";
import type { Todo, TodoFormData } from "../types/todo.types";
import { TodoCategory, TodoPriority } from "../types/todo.types";

interface TodoFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: TodoFormData) => Promise<void>;
  initialData?: Todo;
  mode?: "create" | "edit";
}

export function TodoForm({
  open,
  onOpenChange,
  onSubmit,
  initialData,
  mode = "create",
}: TodoFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset,
  } = useForm<TodoFormData>({
    resolver: zodResolver(todoSchema),
    defaultValues: initialData
      ? {
          title: initialData.title,
          description: initialData.description,
          category: initialData.category,
          priority: initialData.priority,
          dueDate: initialData.dueDate
            ? new Date(initialData.dueDate)
            : undefined,
          userEmail: initialData.userEmail,
        }
      : {
          category: TodoCategory.PERSONAL,
          priority: TodoPriority.MEDIUM,
        },
  });

  const selectedDate = watch("dueDate");
  const selectedCategory = watch("category");
  const selectedPriority = watch("priority");

  const handleFormSubmit = async (data: TodoFormData) => {
    setIsSubmitting(true);
    try {
      await onSubmit(data);
      reset();
      onOpenChange(false);
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      reset();
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {mode === "create" ? "Nueva Tarea" : "Editar Tarea"}
          </DialogTitle>
          <DialogDescription>
            {mode === "create"
              ? "Completa los campos para crear una nueva tarea"
              : "Modifica los campos que desees actualizar"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
          {/* Título */}
          <div className="space-y-2">
            <label htmlFor="title" className="text-sm font-medium">
              Título <span className="text-destructive">*</span>
            </label>
            <Input
              id="title"
              placeholder="Ej: Completar informe mensual"
              {...register("title")}
              disabled={isSubmitting}
            />
            {errors.title && (
              <p className="text-sm text-destructive">{errors.title.message}</p>
            )}
          </div>

          {/* Descripción */}
          <div className="space-y-2">
            <label htmlFor="description" className="text-sm font-medium">
              Descripción
            </label>
            <textarea
              id="description"
              placeholder="Agrega detalles adicionales (opcional)"
              className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              {...register("description")}
              disabled={isSubmitting}
            />
            {errors.description && (
              <p className="text-sm text-destructive">
                {errors.description.message}
              </p>
            )}
          </div>

          {/* Categoría y Prioridad */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Categoría */}
            <div className="space-y-2">
              <label htmlFor="category" className="text-sm font-medium">
                Categoría <span className="text-destructive">*</span>
              </label>
              <Select
                value={selectedCategory}
                onValueChange={(value) =>
                  setValue("category", value as TodoCategory)
                }
                disabled={isSubmitting}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona una categoría" />
                </SelectTrigger>
                <SelectContent>
                  {categoryOptionsForm.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.category && (
                <p className="text-sm text-destructive">
                  {errors.category.message}
                </p>
              )}
            </div>

            {/* Prioridad */}
            <div className="space-y-2">
              <label htmlFor="priority" className="text-sm font-medium">
                Prioridad <span className="text-destructive">*</span>
              </label>
              <Select
                value={selectedPriority}
                onValueChange={(value) =>
                  setValue("priority", value as TodoPriority)
                }
                disabled={isSubmitting}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona la prioridad" />
                </SelectTrigger>
                <SelectContent>
                  {priorityOptionsForm.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      <span className={option.color}>{option.label}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.priority && (
                <p className="text-sm text-destructive">
                  {errors.priority.message}
                </p>
              )}
            </div>
          </div>

          {/* Fecha de vencimiento */}
          <div className="space-y-2">
            <label htmlFor="dueDate" className="text-sm font-medium">
              Fecha de vencimiento
            </label>
            <div className="relative">
              <Button
                type="button"
                variant="outline"
                className="w-full justify-start text-left font-normal"
                onClick={() => setShowCalendar(!showCalendar)}
                disabled={isSubmitting}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {selectedDate ? (
                  format(selectedDate, "PPP", { locale: es })
                ) : (
                  <span className="text-muted-foreground">
                    Selecciona una fecha (opcional)
                  </span>
                )}
              </Button>
              {showCalendar && (
                <div className="absolute z-10 mt-2 bg-background border rounded-md shadow-md p-3">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={(date) => {
                      setValue("dueDate", date);
                      setShowCalendar(false);
                    }}
                    disabled={(date) => date < new Date()}
                    initialFocus
                  />
                </div>
              )}
            </div>
            {errors.dueDate && (
              <p className="text-sm text-destructive">
                {errors.dueDate.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label htmlFor="userEmail" className="text-sm font-medium">
              Email para notificaciones
            </label>
            <Input
              id="userEmail"
              type="email"
              placeholder="tu@email.com (opcional)"
              {...register("userEmail")}
              disabled={isSubmitting}
            />
            {errors.userEmail && (
              <p className="text-sm text-destructive">
                {errors.userEmail.message}
              </p>
            )}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isSubmitting}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {mode === "create" ? "Crear Tarea" : "Guardar Cambios"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
