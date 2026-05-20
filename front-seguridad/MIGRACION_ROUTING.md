# 🛡️ Protección de Rutas y Estructura de Módulos

## Resumen de Cambios

Se ha implementado un sistema completo de **protección de rutas** usando React Router v7 con una arquitectura de **módulos/features**. Esto permite una mejor organización del código y seguridad en la aplicación.

## 🔐 Características Implementadas

### 1. Protección de Rutas Basada en Autenticación

#### PrivateRoute
- Protege rutas que requieren estar autenticado
- Redirige a `/auth/login` si no hay usuario
- Valida rol si se especifica (ej: solo admin)
- Muestra loader mientras se verifica la sesión

#### PublicRoute
- Para rutas de login/registro
- Redirige a `/dashboard` si ya estás autenticado
- Muestra loader mientras se verifica la sesión

### 2. Estructura de Módulos

La app está organizada en módulos independientes, cada uno con:
- **pages/**: Páginas principales del módulo
- **components/**: Componentes reutilizables
- **services/**: Lógica de negocio (opcional)
- **hooks/**: Custom hooks (opcional)
- **types/**: Tipos TypeScript (opcional)

Módulos actuales:
- `auth/`: Login, Register
- `admin/`: Panel de administración (solo admin)
- `categorias/`: Gestión de categorías
- `dashboard/`: Panel principal

### 3. Router Centralizado

Archivo principal: `src/router/appRouter.tsx`

```typescript
// Rutas públicas
/auth/login      → LoginPage
/auth/register   → RegisterPage

// Rutas protegidas
/dashboard       → DashboardPage (requiere auth)
/categorias      → CategoriasPage (requiere auth)
/admin          → AdminPage (requiere auth + rol admin)
```

## 📦 Dependencias Nuevas

```json
{
  "dependencies": {
    "react-router-dom": "^7.0.0"
  }
}
```

**Instalar:**
```bash
pnpm install
```

## 🚀 Cómo Usar

### Agregar una Nueva Ruta Protegida

1. Crear el módulo:
```
src/modules/miModulo/
├── pages/
│   └── MiPaginaPage.tsx
└── components/
```

2. Crear la página:
```typescript
// src/modules/miModulo/pages/MiPaginaPage.tsx
export function MiPaginaPage() {
  return <div>Mi página</div>
}
```

3. Agregar al router:
```typescript
// src/router/appRouter.tsx
{
  path: 'mipagina',
  element: (
    <PrivateRoute requiredRole="admin"> {/* opcional */}
      <MiPaginaPage />
    </PrivateRoute>
  ),
}
```

### Agregar una Nueva Ruta Pública

```typescript
{
  path: 'auth',
  element: <PublicLayout />,
  children: [
    {
      path: 'mirutapublica',
      element: (
        <PublicRoute>
          <MiPaginaPublica />
        </PublicRoute>
      ),
    },
  ],
}
```

### Verificar Autenticación en Componentes

```typescript
import { useAuthStore } from '@/stores/useAuthStore'

function MiComponente() {
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)

  if (!user) return null

  return (
    <div>
      Hola {user.full_name}
      <button onClick={() => logout()}>Logout</button>
    </div>
  )
}
```

## 🔄 Flujo de Autenticación

```
1. Usuario entra a la app
   ↓
2. InitApp ejecuta checkAuth()
   ↓
3. Se verifica sesión con backend (cookie httpOnly)
   ↓
4. Si hay usuario:
   - Se almacena en Zustand store
   - Usuario puede acceder a rutas protegidas
   ↓
5. Si no hay usuario:
   - Se redirige a /auth/login
   - Solo puede acceder a rutas públicas
```

## 📁 Estructura Final del Proyecto

```
src/
├── router/
│   ├── appRouter.tsx       (✨ NUEVO)
│   ├── PrivateRoute.tsx    (✨ NUEVO)
│   ├── PublicRoute.tsx     (✨ NUEVO)
│   └── index.ts
│
├── modules/               (✨ REORGANIZADO)
│   ├── auth/
│   │   ├── pages/
│   │   └── index.ts
│   ├── admin/
│   │   ├── pages/
│   │   ├── components/
│   │   └── index.ts
│   ├── categorias/
│   │   ├── pages/
│   │   ├── components/
│   │   └── index.ts
│   └── dashboard/
│       ├── pages/
│       └── index.ts
│
├── components/
│   ├── layout/
│   ├── InitApp.tsx        (✨ NUEVO)
│   └── ...
│
├── stores/
│   └── useAuthStore.ts
│
├── lib/
│   └── ...
│
├── main.tsx               (✨ ACTUALIZADO)
├── App.tsx                (✨ ACTUALIZADO)
└── index.css
```

## ✅ Checklist

- [x] Instalar react-router-dom
- [x] Crear estructura de módulos
- [x] Implementar PrivateRoute y PublicRoute
- [x] Crear appRouter con todas las rutas
- [x] Migrar componentes a módulos
- [x] Actualizar main.tsx con RouterProvider
- [x] Crear documentación

## 🎯 Próximos Pasos (Opcionales)

- Agregar lazy loading de módulos
- Implementar breadcrumbs
- Agregar transiciones de páginas
- Crear layouts más específicos por módulo
- Agregar breadcrumbs con useLocation

## 📚 Documentación

Ver `ESTRUCTURA_MODULES.md` para más detalles sobre la estructura de módulos.

## ❓ Preguntas Frecuentes

**P: ¿Cómo cambio a qué módulo es protegido?**
R: En `appRouter.tsx`, envuelve la ruta con `<PrivateRoute>` para hacerla protegida, o sin wrapper para hacerla pública.

**P: ¿Cómo valido roles?**
R: Usa `<PrivateRoute requiredRole="admin">` para que solo los admins puedan acceder.

**P: ¿Dónde está la cookie de autenticación?**
R: Es httpOnly, administrada automáticamente por el navegador. El backend la envía en las respuestas de login.

**P: ¿Cómo agrego un nuevo módulo?**
R: Crea una carpeta en `src/modules/`, copia la estructura de otro módulo y agrega las rutas en `appRouter.tsx`.

---

**Versión**: 1.0.0  
**Fecha**: 14 de mayo de 2026  
**Autor**: GitHub Copilot
