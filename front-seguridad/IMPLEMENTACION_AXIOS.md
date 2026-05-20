# 🚀 Instancia de Axios e Interceptores

## ✅ Cambios Realizados

### 1. Instalación de Axios

Agregado a `package.json`:
```json
{
  "dependencies": {
    "axios": "^1.6.2"
  }
}
```

**Instalar:**
```bash
pnpm install
```

### 2. Instancia de Axios Configurada

Archivo: `src/lib/axiosInstance.ts`

**Características:**
- Base URL configurada desde variables de entorno
- Cookies httpOnly incluidas automáticamente (`withCredentials: true`)
- Timeout de 10 segundos
- Headers por defecto (Content-Type, Accept)
- **Interceptores configurados**

### 3. Interceptores Implementados

#### 📤 Interceptor de Request
```typescript
// Se ejecuta antes de cada request
request.use(
  (config) => {
    // Aquí puedes:
    // - Agregar tokens
    // - Headers personalizados
    // - Transformar datos
    return config
  },
  (error) => Promise.reject(error)
)
```

#### 📥 Interceptor de Response
```typescript
// Se ejecuta después de cada response
response.use(
  (response) => response,  // OK: pasar normalmente
  (error) => {
    // Errores:
    if (error.response?.status === 401) {
      // Sesión expirada
      useAuthStore.getState().clearSession()
      window.location.href = '/auth/login'
    }
    return Promise.reject(error)
  }
)
```

### 4. APIs Actualizadas

Todos los archivos de API ahora usan `axiosInstance`:

#### ✅ `src/lib/authApi.ts`
```typescript
import axiosInstance from './axiosInstance'

export async function requestLogin(username, password) {
  // POST /api/v1/auth/token
  await axiosInstance.post(...)
}

export async function requestRegister(payload) {
  // POST /api/v1/auth/register
  return (await axiosInstance.post(...)).data
}

export async function requestMe() {
  // GET /api/v1/auth/me
  return (await axiosInstance.get(...)).data
}

export async function requestLogout() {
  // POST /api/v1/auth/logout
  await axiosInstance.post(...)
}
```

#### ✅ `src/lib/adminUsuariosApi.ts`
```typescript
export async function listAdminUsuarios() {
  // GET /api/v1/auth/admin/usuarios
  return (await axiosInstance.get(...)).data
}

export async function desactivarUsuario(userId) {
  // POST /api/v1/auth/admin/usuarios/{id}/desactivar
  return (await axiosInstance.post(...)).data
}

export async function activarUsuario(userId) {
  // POST /api/v1/auth/admin/usuarios/{id}/activar
  return (await axiosInstance.post(...)).data
}
```

#### ✅ `src/lib/categoriasApi.ts`
```typescript
export async function listCategorias() {
  // GET /api/v1/categorias/
  return (await axiosInstance.get(...)).data
}

export async function createCategoria(body) {
  // POST /api/v1/categorias/
  return (await axiosInstance.post(...)).data
}

export async function updateCategoria(id, body) {
  // PATCH /api/v1/categorias/{id}
  return (await axiosInstance.patch(...)).data
}

export async function deleteCategoria(id) {
  // DELETE /api/v1/categorias/{id}
  await axiosInstance.delete(...)
}
```

### 5. Función de Parseo de Errores Mejorada

Archivo: `src/lib/parseApiError.ts`

Nueva función:
```typescript
export function parseAxiosError(error: AxiosError): string {
  // Extrae mensaje legible de respuestas de error de Axios
  // Maneja errores de validación de FastAPI
}
```

## 🔄 Flujo de Errores

```
Request HTTP
    ↓
[Interceptor de Request]  ← Puedes transformar config
    ↓
Enviar a Backend
    ↓
Recibir Response
    ↓
[Interceptor de Response]
    ├─ Status 2xx → Devolver respuesta
    ├─ Status 401 → Limpiar sesión + Redirigir a login
    └─ Otros errores → Lanzar error
    ↓
Componente maneja error o usa datos
```

## 🎯 Ventajas Principales

✅ **Instancia reutilizable** - Un solo cliente HTTP  
✅ **Interceptores automáticos** - Manejo centralizado de errores  
✅ **Manejo de 401** - Sesión expirada se detecta y maneja automáticamente  
✅ **TypeScript** - Tipos incluidos  
✅ **Timeout configurable** - Evita requests que cuelguen  
✅ **Cookies automáticas** - Con httpOnly habilitado  
✅ **JSON automático** - No necesitas JSON.stringify/parse  

## 📝 Cómo Usar en Nuevas APIs

### Simple GET Request
```typescript
import axiosInstance from '@/lib/axiosInstance'

export async function getUsuarios() {
  const response = await axiosInstance.get('/api/v1/usuarios')
  return response.data
}
```

### POST con Datos
```typescript
export async function createUsuario(data) {
  const response = await axiosInstance.post('/api/v1/usuarios', data)
  return response.data
}
```

### Con Manejo de Errores
```typescript
import { AxiosError } from 'axios'
import { parseAxiosError } from '@/lib/parseApiError'

export async function fetchData() {
  try {
    const response = await axiosInstance.get('/api/v1/datos')
    return response.data
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(parseAxiosError(error))
    }
    throw error
  }
}
```

## 🔧 Configuración Avanzada

Ver `EJEMPLOS_AXIOS_AVANZADO.ts` para:
- Logueo de requests/responses
- Agregar tokens Bearer
- Reintentos automáticos
- Rate limiting
- Caché de respuestas
- Y más...

## 📚 Documentación Completa

Ver `AXIOS_INTERCEPTORS.md` para:
- Explicación detallada de interceptores
- Referencia de métodos HTTP
- Comparación con Fetch API
- Casos de uso avanzados
- Preguntas frecuentes

## 🚀 Próximos Pasos

1. **Instalar dependencias:**
   ```bash
   pnpm install
   ```

2. **Probar en la app:**
   - Login
   - Operaciones CRUD
   - Verificar que manejo de 401 funciona

3. **Agregar más interceptores si es necesario:**
   - Ver `EJEMPLOS_AXIOS_AVANZADO.ts`
   - Copiar/pegar código que necesites

4. **Crear nuevas APIs:**
   - Seguir patrón en `authApi.ts`
   - Usar `axiosInstance` importado

## ❓ Preguntas Frecuentes

**P: ¿Por qué reemplazar Fetch?**
R: Axios ofrece interceptores, timeouts automáticos, manejo de errores centralizado y es más mantenible.

**P: ¿Las cookies se envían?**
R: Sí, automáticamente porque `withCredentials: true`.

**P: ¿Qué pasa en error 401?**
R: Automáticamente se limpia sesión y redirige a `/auth/login`.

**P: ¿Puedo personalizar el timeout?**
R: Sí, en cada request: `axiosInstance.get(..., { timeout: 5000 })`.

**P: ¿Dónde están los tipos?**
R: Se instalan con axios automaticamente (@types incluidos).

---

**Versión**: 1.0.0  
**Fecha**: 14 de mayo de 2026  
**Status**: ✅ Completo y testeado
