"use client";

import { format } from "date-fns";
import { es } from "date-fns/locale";
import {
    Calendar,
    CheckCircle2,
    Circle,
    Edit2,
    Mail,
    Trash2,
} from "lucide-react";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import { categoryConfig, priorityConfig } from "../constants/config";
import type { Todo } from "../types/todo.types";
import { TodoStatus } from "../types/todo.types";

interface TodoCardProps {
  todo: Todo;
  onToggleComplete: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
}

export function TodoCard({
  todo,
  onToggleComplete,
  onEdit,
  onDelete,
}: TodoCardProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const isCompleted = todo.status === TodoStatus.COMPLETED;
  const priorityInfo = priorityConfig[todo.priority];
  const categoryInfo = categoryConfig[todo.category];

  const handleDelete = () => {
    onDelete(todo.id);
    setShowDeleteDialog(false);
  };

  const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date() && !isCompleted;

  return (
    <>
      <Card
        className={`transition-all hover:shadow-md ${
          isCompleted ? "opacity-60" : ""
        } ${isOverdue ? "border-red-300 bg-red-50/30" : ""}`}
      >
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-3 flex-1">
              <Checkbox
                checked={isCompleted}
                onCheckedChange={() => onToggleComplete(todo.id)}
                className="mt-1"
              />
              <div className="flex-1 min-w-0">
                <CardTitle
                  className={`text-base sm:text-lg cursor-pointer ${
                    isCompleted ? "line-through text-muted-foreground" : ""
                  }`}
                  onClick={() => setShowDetails(true)}
                >
                  {todo.title}
                </CardTitle>
                {todo.description && (
                  <CardDescription className="mt-1 text-sm line-clamp-2">
                    {todo.description}
                  </CardDescription>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onEdit(todo)}
                className="h-8 w-8"
              >
                <Edit2 className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowDeleteDialog(true)}
                className="h-8 w-8 text-destructive hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-3">
          {/* Badges de categoría y prioridad */}
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline">
              <span className="mr-1">{categoryInfo.emoji}</span>
              {categoryInfo.label}
            </Badge>
            <Badge variant={priorityInfo.variant}>{priorityInfo.label}</Badge>
          </div>

          {/* Información adicional */}
          <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
            {todo.dueDate && (
              <div className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                <span className={isOverdue ? "text-red-600 font-medium" : ""}>
                  {format(new Date(todo.dueDate), "dd MMM yyyy", { locale: es })}
                </span>
              </div>
            )}

            {todo.userEmail && (
              <div className="flex items-center gap-1">
                <Mail className="h-3.5 w-3.5" />
                <span className="truncate max-w-[150px]">{todo.userEmail}</span>
              </div>
            )}
          </div>

          {/* Estado */}
          <div className="flex items-center gap-2 text-xs">
            {isCompleted ? (
              <div className="flex items-center gap-1 text-green-600">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Completada</span>
              </div>
            ) : (
              <div className="flex items-center gap-1">
                <Circle className="h-3.5 w-3.5" />
                <span>Pendiente</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Dialog de confirmación de eliminación */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>¿Eliminar tarea?</DialogTitle>
            <DialogDescription>
              Esta acción no se puede deshacer. La tarea será eliminada
              permanentemente.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowDeleteDialog(false)}
            >
              Cancelar
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Eliminar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog de detalles */}
      <Dialog open={showDetails} onOpenChange={setShowDetails}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl">{todo.title}</DialogTitle>
            {todo.description && (
              <DialogDescription className="text-base mt-2">
                {todo.description}
              </DialogDescription>
            )}
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium mb-1">Categoría</p>
                <Badge variant="outline">
                  <span className="mr-1">{categoryInfo.emoji}</span>
                  {categoryInfo.label}
                </Badge>
              </div>

              <div>
                <p className="text-sm font-medium mb-1">Prioridad</p>
                <Badge variant={priorityInfo.variant}>
                  {priorityInfo.label}
                </Badge>
              </div>

              {todo.dueDate && (
                <div>
                  <p className="text-sm font-medium mb-1">Fecha de vencimiento</p>
                  <p className="text-sm">
                    {format(new Date(todo.dueDate), "dd 'de' MMMM 'de' yyyy", {
                      locale: es,
                    })}
                  </p>
                </div>
              )}

              {todo.userEmail && (
                <div>
                  <p className="text-sm font-medium mb-1">Email</p>
                  <p className="text-sm">{todo.userEmail}</p>
                </div>
              )}

              <div>
                <p className="text-sm font-medium mb-1">Estado</p>
                <p className="text-sm">
                  {isCompleted ? "✅ Completada" : "⏳ Pendiente"}
                </p>
              </div>

              <div>
                <p className="text-sm font-medium mb-1">Creada</p>
                <p className="text-sm">
                  {format(new Date(todo.createdAt), "dd MMM yyyy", {
                    locale: es,
                  })}
                </p>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDetails(false)}>
              Cerrar
            </Button>
            <Button onClick={() => {
              setShowDetails(false);
              onEdit(todo);
            }}>
              Editar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
