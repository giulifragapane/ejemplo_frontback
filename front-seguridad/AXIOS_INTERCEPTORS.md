# 🔧 Configuración de Axios e Interceptores

## 📦 Instalación

Axios ya está agregado a `package.json`:

```bash
pnpm install
```

## 🏗️ Estructura 

### Archivo Principal: `src/lib/axiosInstance.ts`

Exporta una instancia singleton de Axios configurada con:

```typescript
const axiosInstance = axios.create({
  baseURL: getApiBase(),         // Base URL desde .env
  withCredentials: true,          // Incluye cookies httpOnly
  timeout: 10000,                 // Timeout de 10 segundos
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
})
```

## 🔐 Interceptores

### 1. Interceptor de Request

```typescript
interceptors.request.use(
  (config) => {
    // Puedes agregar lógica aquí:
    // - Tokens adicionales
    // - Headers personalizados
    // - Transformar datos
    return config
  },
  (error) => Promise.reject(error)
)
```

**Casos de uso:**
- Agregar un header `X-Custom-Header`
- Transformar datos antes de enviar
- Loguear requests

### 2. Interceptor de Response

```typescript
interceptors.response.use(
  (response) => response,  // Respuesta ok: pasar normalmente
  (error) => {
    if (error.response?.status === 401) {
      // Token expirado o inválido
      useAuthStore.getState().clearSession()
      window.location.href = '/auth/login'
    }
    return Promise.reject(error)
  }
)
```

**Manejo automático:**
- 401 (No autorizado): Limpia sesión y redirige a login
- Otros errores: Se propagan al llamador

## 📡 APIs Actualizadas

Todos los archivos de API ahora usan axios:

### `authApi.ts`
```typescript
import axiosInstance from './axiosInstance'

export async function requestLogin(username: string, password: string) {
  const body = new URLSearchParams({ username, password })
  await axiosInstance.post('/api/v1/auth/token', body, {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  })
}

export async function requestRegister(payload) {
  const response = await axiosInstance.post('/api/v1/auth/register', payload)
  return response.data
}

export async function requestMe() {
  const response = await axiosInstance.get('/api/v1/auth/me')
  return response.data
}

export async function requestLogout() {
  await axiosInstance.post('/api/v1/auth/logout')
}
```

### `adminUsuariosApi.ts`
```typescript
export async function listAdminUsuarios() {
  const response = await axiosInstance.get('/api/v1/auth/admin/usuarios')
  return response.data
}

export async function desactivarUsuario(userId) {
  const response = await axiosInstance.post(
    `/api/v1/auth/admin/usuarios/${userId}/desactivar`
  )
  return response.data
}
```

### `categoriasApi.ts`
```typescript
export async function listCategorias() {
  const response = await axiosInstance.get('/api/v1/categorias/')
  return response.data
}

export async function createCategoria(body) {
  const response = await axiosInstance.post('/api/v1/categorias/', body)
  return response.data
}

export async function updateCategoria(id, body) {
  const response = await axiosInstance.patch(`/api/v1/categorias/${id}`, body)
  return response.data
}

export async function deleteCategoria(id) {
  await axiosInstance.delete(`/api/v1/categorias/${id}`)
}
```

## ✨ Ventajas de Axios

### vs Fetch API

| Característica | Axios | Fetch |
|---|---|---|
| Instancia reutilizable | ✅ | ❌ |
| Interceptores | ✅ | ❌ |
| Timeout automático | ✅ | ❌ |
| JSON automático | ✅ | ✅ |
| Manejo de errores | ✅ | ⚠️ Manual |
| Request cancellation | ✅ | ❌ |
| Upload con progress | ✅ | ❌ |

## 🚀 Cómo Usar en Componentes

### Ejemplo 1: Llamada API Simple

```typescript
import * as categoriasApi from '@/lib/categoriasApi'

export function CategoriasPanel() {
  const [categorias, setCategorias] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    categoriasApi.listCategorias()
      .then(setCategorias)
      .catch(err => setError(err.message))
  }, [])
}
```

### Ejemplo 2: Con Manejo de Errores

```typescript
import axiosInstance from '@/lib/axiosInstance'
import { parseAxiosError } from '@/lib/parseApiError'

async function fetchData() {
  try {
    const response = await axiosInstance.get('/api/v1/usuarios')
    console.log(response.data)
  } catch (error) {
    if (error instanceof AxiosError) {
      const message = parseAxiosError(error)
      console.error(message)
    }
  }
}
```

### Ejemplo 3: Usando Custom Hook

```typescript
import { useState, useEffect } from 'react'
import axiosInstance from '@/lib/axiosInstance'

export function useApi(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    axiosInstance.get(url)
      .then(res => setData(res.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [url])

  return { data, loading, error }
}
```

## 🔧 Configuración Avanzada

### Agregar Token Bearer (si es necesario)

Si necesitas agregar un token Bearer adicional al localStorage:

```typescript
// En axiosInstance.ts
this.instance.interceptors.request.use((config) => {
  const token = localStorage.getItem('custom_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
```

### Reintentar en Error 401

```typescript
// En axiosInstance.ts
let isRefreshing = false

this.instance.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401 && !isRefreshing) {
      isRefreshing = true
      try {
        // Intentar refrescar token
        await axiosInstance.post('/api/v1/auth/refresh')
        isRefreshing = false
        // Reintentar request original
        return this.instance(error.config)
      } catch {
        isRefreshing = false
        useAuthStore.getState().clearSession()
        window.location.href = '/auth/login'
      }
    }
    return Promise.reject(error)
  }
)
```

### Loguear Todas las Requests

```typescript
// En axiosInstance.ts
this.instance.interceptors.request.use((config) => {
  console.log(`[${config.method?.toUpperCase()}] ${config.url}`)
  return config
})

this.instance.interceptors.response.use(
  (response) => {
    console.log(`✓ ${response.status}`)
    return response
  },
  (error) => {
    console.error(`✗ ${error.response?.status}: ${error.message}`)
    return Promise.reject(error)
  }
)
```

## 📚 Referencia de Métodos

```typescript
// GET
axiosInstance.get('/api/usuarios')

// POST
axiosInstance.post('/api/usuarios', { nombre: 'Juan' })

// PUT (reemplaza todo)
axiosInstance.put('/api/usuarios/1', { nombre: 'Juan' })

// PATCH (actualiza parcialmente)
axiosInstance.patch('/api/usuarios/1', { nombre: 'Juan' })

// DELETE
axiosInstance.delete('/api/usuarios/1')

// Headers personalizados
axiosInstance.get('/api/usuarios', {
  headers: { 'X-Custom': 'value' }
})

// Parámetros de query
axiosInstance.get('/api/usuarios', {
  params: { page: 1, limit: 10 }
})

// Timeout personalizado
axiosInstance.get('/api/usuarios', {
  timeout: 5000
})
```

## ❓ Preguntas Frecuentes

**P: ¿Las cookies se envían automáticamente?**
R: Sí, porque `withCredentials: true` está configurado.

**P: ¿Qué pasa si el servidor no responde en 10 segundos?**
R: Se cancela la request y se lanza un error de timeout.

**P: ¿Cómo cancelo una request?**
R: Usa `AbortController`:
```typescript
const controller = new AbortController()
axiosInstance.get('/api/usuarios', { signal: controller.signal })
controller.abort()
```

**P: ¿Dónde están los tipos de Axios?**
R: Se instalan automáticamente con `pnpm install axios` (incluye @types).

---

**Versión**: 1.0.0  
**Última actualización**: 14 de mayo de 2026
