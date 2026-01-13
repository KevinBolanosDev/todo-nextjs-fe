# 📋 Todo List con Notificaciones - Sistema Completo

[![Next.js](https://img.shields.io/badge/Next.js-16.1-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-blue)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-38bdf8)](https://tailwindcss.com/)

## 🎯 Descripción del Proyecto

Aplicación moderna de gestión de tareas con arquitectura escalable, validación robusta y preparada para notificaciones automáticas mediante n8n. Implementa las mejores prácticas de desarrollo con TypeScript, validación de datos con Zod 4 y componentes reutilizables con Shadcn UI.

---

## 📐 Stack Tecnológico

### Frontend

| Tecnología          | Versión | Propósito                           |
| ------------------- | ------- | ----------------------------------- |
| **Next.js**         | 16.1.1  | Framework React con App Router      |
| **React**           | 19.2.3  | Biblioteca UI con Server Components |
| **TypeScript**      | 5.x     | Tipado estático                     |
| **Tailwind CSS**    | 4.x     | Estilos utility-first               |
| **Shadcn/ui**       | Latest  | Componentes UI accesibles           |
| **Zod**             | 4.3.5   | Validación de esquemas              |
| **React Hook Form** | 7.71.0  | Gestión de formularios              |
| **Axios**           | 1.13.2  | Cliente HTTP                        |
| **date-fns**        | 4.1.0   | Manipulación de fechas              |
| **Lucide React**    | 0.562.0 | Íconos modernos                     |

### Backend (Próximamente)

- **n8n**: Workflows de automatización
- **API REST**: Backend personalizado con Node.js
- **Notificaciones**: Email

---

## 🏗️ Arquitectura del Proyecto

### Estructura de Carpetas

```
to-do-fe-nextjs/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Layout raíz con fuentes Geist
│   ├── page.tsx                 # Página principal
│   ├── globals.css              # Estilos globales + Tailwind
│   └── favicon.ico
│
├── features/                     # 🎯 Feature-based Architecture
│   └── todos/
│       ├── types/
│       │   └── todo.types.ts    # Interfaces y Enums
│       ├── schemas/
│       │   └── todo.schema.ts   # Validación con Zod 4
│       ├── services/
│       │   └── todoService.ts   # Llamadas API
│       ├── hooks/
│       │   ├── useTodos.ts      # Lógica de tareas
│       │   └── useTodoFilters.ts # Lógica de filtros
│       └── components/          # (Próximamente)
│           ├── TodoCard.tsx
│           ├── TodoForm.tsx
│           ├── TodoList.tsx
│           └── TodoFilters.tsx
│
├── components/                   # Componentes reutilizables
│   └── ui/                      # Shadcn UI components
│       ├── badge.tsx
│       ├── button.tsx
│       ├── calendar.tsx
│       ├── card.tsx
│       ├── checkbox.tsx
│       ├── dialog.tsx
│       ├── input.tsx
│       └── select.tsx
│
├── lib/                          # Utilidades y configuración
│   ├── api.ts                   # Instancia Axios configurada
│   └── utils.ts                 # Helpers (cn, etc.)
│
├── public/                       # Archivos estáticos
├── .env.local                   # Variables de entorno (crear)
├── components.json              # Configuración Shadcn
├── package.json
├── tsconfig.json
└── tailwind.config.js
```

---

## 🚀 Instalación y Configuración

### Prerrequisitos

- **Node.js** 18+ o 20+
- **npm**, **pnpm** o **yarn**

### Pasos de Instalación

```bash
# 1. Clonar el repositorio
git clone <tu-repositorio>
cd to-do-fe-nextjs

# 2. Instalar dependencias
npm install
# o
pnpm install

# 3. Configurar variables de entorno
cp .env.example .env.local
# Editar .env.local con tus valores

# 4. Ejecutar en desarrollo
npm run dev

# 5. Abrir en el navegador
# http://localhost:3000
```

### Variables de Entorno

Crear archivo `.env.local`:

```env
# URL del backend API
NEXT_PUBLIC_API_URL=http://localhost:3001/api

# (Opcional) Configuración de n8n
NEXT_PUBLIC_N8N_WEBHOOK_URL=https://tu-n8n-instance.com/webhook
```

---

## 📦 Características Implementadas

### ✅ Arquitectura Base

- [x] Configuración de Next.js 16 con App Router
- [x] TypeScript estricto configurado
- [x] Tailwind CSS 4 con fuentes Geist
- [x] Componentes Shadcn UI integrados

### ✅ Custom Hooks

#### `useTodos` - Gestión de Tareas

```typescript
const {
  todos, // Lista de tareas
  isLoading, // Estado de carga
  error, // Errores
  createTodo, // Crear tarea
  updateTodo, // Actualizar tarea
  deleteTodo, // Eliminar tarea
  toggleComplete, // Cambiar estado
  refetch, // Recargar datos
} = useTodos();
```

### ✅ Servicio de API

```typescript
// features/todos/services/todoService.ts

export const todoService = {
  getAll: () => api.get<Todo[]>("/todos"),
  getById: (id: string) => api.get<Todo>(`/todos/${id}`),
  create: (data: TodoFormData) => api.post<Todo>("/todos", data),
  update: (id: string, data: Partial<TodoFormData>) =>
    api.patch<Todo>(`/todos/${id}`, data),
  delete: (id: string) => api.delete(`/todos/${id}`),
  toggleComplete: (id: string) => api.patch<Todo>(`/todos/${id}/toggle`),
};
```

### ✅ Componentes UI Implementados

#### TodoCard - Tarjeta de Tarea Individual

**Características:**

- ✅ Checkbox para marcar como completada
- ✅ Badges de categoría y prioridad con colores
- ✅ Indicador de fecha de vencimiento con estado
- ✅ Acciones rápidas: editar y eliminar
- ✅ Modal de detalles completos
- ✅ Confirmación antes de eliminar
- ✅ Indicador visual de tareas vencidas

#### TodoList - Lista de Tareas

**Características:**

- ✅ Renderizado eficiente de múltiples tareas
- ✅ Estados de carga con skeleton screens
- ✅ Manejo de errores con mensaje amigable
- ✅ Estado vacío con ilustración
- ✅ Integración con TodoCard

#### TodoForm - Formulario de Creación/Edición

**Características:**

- ✅ Validación en tiempo real con Zod
- ✅ Integración con React Hook Form
- ✅ Selector de fecha con calendario
- ✅ Selects personalizados para categoría y prioridad
- ✅ Modo crear y editar en el mismo componente
- ✅ Prevención de cierre accidental durante envío
- ✅ Mensajes de error descriptivos

#### TodoFilters - Panel de Filtros

**Características:**

- ✅ Búsqueda por texto en tiempo real
- ✅ Filtros por estado (pendiente/completada)
- ✅ Filtros por categoría
- ✅ Filtros por prioridad
- ✅ Badges de filtros activos
- ✅ Contador de resultados
- ✅ Botón para limpiar todos los filtros

#### TodoStats - Dashboard de Estadísticas

**Características:**

- ✅ Total de tareas
- ✅ Tareas completadas con porcentaje
- ✅ Tareas pendientes
- ✅ Tareas vencidas
- ✅ Distribución por prioridad
- ✅ Tareas próximas a vencer (3 días)
- ✅ Barra de progreso visual
- ✅ Diseño responsive con grid

---

## 📋 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Inicia servidor en localhost:3000

# Producción
npm run build        # Genera build optimizado
npm start            # Ejecuta build de producción

# Calidad de Código
npm run lint         # Ejecuta ESLint
```

---

## 🔧 Configuración Avanzada

### TypeScript

El proyecto usa configuración estricta:

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true
  }
}
```

### Tailwind CSS 4

```js
// Configuración con Geist fonts
"--font-geist-sans";
"--font-geist-mono";
```

### Axios Interceptors

Manejo global de errores configurado en `lib/api.ts`:

```typescript
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error);
    return Promise.reject(error);
  }
);
```

---

## 🎯 Roadmap y Próximos Pasos

### Fase 2: UI Components ✅ Completada

- [x] `TodoCard` - Tarjeta individual de tarea con acciones
- [x] `TodoList` - Lista de tareas con estados de carga y error
- [x] `TodoForm` - Formulario con React Hook Form + Zod
- [x] `TodoFilters` - Panel de filtros avanzados con búsqueda
- [x] `TodoStats` - Dashboard de estadísticas completo

### Fase 3: Funcionalidades Avanzadas

- [ ] Drag & Drop para reordenar tareas
- [ ] Búsqueda en tiempo real
- [ ] Paginación y carga infinita
- [ ] Exportar tareas (CSV, JSON)

### Fase 4: Integración Backend

- [ ] Conectar con API REST/GraphQL
- [ ] Autenticación y autorización
- [ ] WebSockets para actualizaciones en tiempo real

### Fase 5: n8n Workflows

- [ ] Email 24h antes del vencimiento
- [ ] Recordatorio diario de pendientes
- [ ] Estadísticas semanales por email

### Fase 6: Testing

- [ ] Tests unitarios con Jest
- [ ] Tests de integración con React Testing Library
- [ ] Tests E2E con Playwright

### Fase 7: Deployment

- [ ] Deploy en Vercel
- [ ] CI/CD con GitHub Actions
- [ ] Monitoreo con Sentry

---

## 🐛 Debugging y Troubleshooting

### Error: "Module not found"

```bash
# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

### Error: "Zod deprecated warning"

✅ **Resuelto**: El proyecto usa Zod 4.x con sintaxis actualizada:

- `z.email()` en lugar de `z.string().email()`
- `z.enum([valores])` en lugar de `z.nativeEnum()`

### Error: API Connection

Verificar `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

---

## 📚 Recursos y Documentación

- [Next.js Docs](https://nextjs.org/docs)
- [React 19 Docs](https://react.dev)
- [Zod Documentation](https://zod.dev)
- [Shadcn UI](https://ui.shadcn.com)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [n8n Documentation](https://docs.n8n.io)

---

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add: AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📝 Changelog

### v0.1.0 (Actual)

- ✅ Configuración inicial Next.js 16 + React 19
- ✅ Arquitectura feature-based implementada
- ✅ Sistema de tipos TypeScript completo
- ✅ Validación con Zod 4.x actualizado
- ✅ Custom hooks: `useTodos`, `useTodoFilters`
- ✅ Servicio API con Axios
- ✅ Componentes Shadcn UI integrados
- ✅ Configuración de Tailwind CSS 4

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más información.

---

## 👨‍💻 Autor

**Kevin Bolaños**

- GitHub: [KevinBolanosDev](https://github.com/tu-usuario)
- Email: im.kevinbolanos.dev@gmail.com

---

## ⭐ Show your support

¡Dale una ⭐️ si este proyecto te ayudó!

---

**Hecho con Next.js, React 19 y TypeScript**
