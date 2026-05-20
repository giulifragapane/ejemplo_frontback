# Estructura de Módulos y Rutas Protegidas

## 📁 Estructura de Carpetas

```
src/
├── router/                    # Configuración de routing
│   ├── appRouter.tsx         # Router principal con protección de rutas
│   ├── PrivateRoute.tsx       # HOC para rutas autenticadas
│   └── PublicRoute.tsx        # HOC para rutas públicas
│
├── modules/                   # Módulos/Features
│   ├── auth/                  # Módulo de autenticación
│   │   └── pages/
│   │       ├── LoginPage.tsx
│   │       └── RegisterPage.tsx
│   │
│   ├── admin/                 # Módulo de administración
│   │   ├── pages/
│   │   │   └── AdminPage.tsx
│   │   └── components/
│   │       └── AdminUsuariosPanel.tsx
│   │
│   ├── categorias/            # Módulo de categorías
│   │   ├── pages/
│   │   │   └── CategoriasPage.tsx
│   │   └── components/
│   │       ├── CategoriasPanel.tsx
│   │       └── CategoriaEditModal.tsx
│   │
│   └── dashboard/             # Módulo del dashboard
│       └── pages/
│           └── DashboardPage.tsx
│
├── stores/                    # Estado global (Zustand)
│   └── useAuthStore.ts
│
├── components/                # Componentes compartidos
│   └── layout/
│       └── UserHeader.tsx
│
├── lib/                       # APIs y utilidades
│   ├── api.ts
│   ├── authApi.ts
│   ├── adminUsuariosApi.ts
│   ├── categoriasApi.ts
│   └── ...
│
└── main.tsx                   # Punto de entrada con RouterProvider
```

## 🔐 Protección de Rutas

### PrivateRoute
Componente que protege rutas requiriendo autenticación:
- Redirige a `/auth/login` si no hay usuario
- Valida rol si se especifica `requiredRole`
- Muestra loader mientras se verifica la sesión

```typescript
<PrivateRoute requiredRole="admin">
  <AdminPage />
</PrivateRoute>
```

### PublicRoute
Componente para rutas públicas (login, register):
- Redirige a `/dashboard` si ya está autenticado
- Muestra loader mientras se verifica la sesión

```typescript
<PublicRoute>
  <LoginPage />
</PublicRoute>
```

## 🛣️ Rutas Disponibles

### Rutas Públicas
- `GET /auth/login` - Página de login
- `GET /auth/register` - Página de registro

### Rutas Protegidas
- `GET /` - Redirige a `/dashboard`
- `GET /dashboard` - Panel principal (requiere autenticación)
- `GET /categorias` - Gestión de categorías (requiere autenticación)
- `GET /admin` - Panel de administración (requiere rol admin)

### Manejo de 404
- Cualquier ruta no definida redirige a `/`

## 📦 Módulos/Features

Cada módulo está organizado en:
- **pages/**: Componentes página principales
- **components/**: Componentes reutilizables del módulo
- **hooks/**: Custom hooks específicos del módulo (opcional)
- **types/**: Tipos específicos del módulo (opcional)
- **services/**: Lógica de negocio del módulo (opcional)

## 🔄 Flujo de Autenticación

1. La app inicia y llama a `checkAuth()` en el store
2. Se verifica la sesión contra el backend (cookie httpOnly)
3. Si hay usuario, se almacena en Zustand
4. Las rutas públicas redirigen a `/dashboard` si estás autenticado
5. Las rutas privadas redirigen a `/auth/login` si no estás autenticado

## 💾 Estado Global (Zustand)

El store de autenticación (`useAuthStore`) contiene:
- `user`: Datos del usuario autenticado
- `isAuthenticated`: Boolean de autenticación
- `isLoading`: Estado de carga
- `login()`: Función para iniciar sesión
- `register()`: Función para registrarse
- `logout()`: Función para cerrar sesión
- `checkAuth()`: Verifica la sesión

## 🎯 Ventajas de esta estructura

✅ **Modular**: Cada feature está aislada en su propio módulo
✅ **Escalable**: Fácil agregar nuevos módulos
✅ **Segura**: Rutas protegidas por rol
✅ **Limpia**: Separación clara de responsabilidades
✅ **Mantenible**: Fácil de navegar y modificar

## 📝 Ejemplo: Agregar un nuevo módulo

1. Crear carpeta en `src/modules/miModulo/`
2. Crear estructura de carpetas: `pages/`, `components/`, etc.
3. Crear página principal en `pages/MiPage.tsx`
4. Agregar rutas en `src/router/appRouter.tsx`
5. Importar y usar `PrivateRoute` si es necesario
