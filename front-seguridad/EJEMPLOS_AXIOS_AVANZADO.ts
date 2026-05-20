/**
 * EJEMPLOS DE CONFIGURACIÓN AVANZADA DE AXIOS
 *
 * Este archivo muestra cómo agregar funcionalidades avanzadas a la instancia
 * de Axios. Copia y pega el código que necesites en src/lib/axiosInstance.ts
 */

// ============================================================
// EJEMPLO 1: Logueo de Requests y Responses
// ============================================================

// Agregar en setupInterceptors() después de los interceptores actuales:
/*
this.instance.interceptors.request.use((config) => {
  const timestamp = new Date().toISOString()
  const method = config.method?.toUpperCase() || 'GET'
  console.log(`[${timestamp}] → ${method} ${config.url}`)
  return config
})

this.instance.interceptors.response.use(
  (response) => {
    const timestamp = new Date().toISOString()
    const status = response.status
    console.log(`[${timestamp}] ✓ ${status} ${response.config.url}`)
    return response
  },
  (error) => {
    const timestamp = new Date().toISOString()
    const status = error.response?.status || '?'
    console.error(
      `[${timestamp}] ✗ ${status} ${error.config?.url}`,
      error.message
    )
    return Promise.reject(error)
  }
)
*/

// ============================================================
// EJEMPLO 2: Agregar Token Bearer al Interceptor
// ============================================================

// Si necesitas un token adicional (además de la cookie httpOnly):

/*
this.instance.interceptors.request.use((config) => {
  // Leer token del localStorage (o sessionStorage)
  const token = localStorage.getItem('auth_token')
  
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  
  return config
})
*/

// ============================================================
// EJEMPLO 3: Reintentar Automaticamente en Errores Temporales
// ============================================================

/*
import axios, { AxiosError } from 'axios'

// Configurar reintentos para errores 5xx (errores del servidor)
this.instance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const config = error.config
    if (!config) return Promise.reject(error)

    // Inicializar contador de reintentos
    config._retry = config._retry || 0
    const maxRetries = 3
    const retryDelay = 1000 // 1 segundo

    // Reintentar solo en errores 5xx
    if (error.response?.status && error.response.status >= 500) {
      if (config._retry < maxRetries) {
        config._retry++
        await new Promise((resolve) => 
          setTimeout(resolve, retryDelay * config._retry)
        )
        return this.instance(config)
      }
    }

    // Manejo de 401 (igual que antes)
    if (error.response?.status === 401) {
      useAuthStore.getState().clearSession()
      window.location.href = '/auth/login'
    }

    return Promise.reject(error)
  }
)

// Declarar el tipo para TypeScript
declare global {
  interface AxiosRequestConfig {
    _retry?: number
  }
}
*/

// ============================================================
// EJEMPLO 4: Agregar Headers Personalizados Globales
// ============================================================

/*
this.instance.interceptors.request.use((config) => {
  // Agregar un ID de solicitud para tracking
  config.headers['X-Request-ID'] = crypto.randomUUID()
  
  // Agregar versión de API
  config.headers['X-API-Version'] = '1.0'
  
  // Agregar información del cliente
  config.headers['X-Client'] = 'web'
  
  return config
})
*/

// ============================================================
// EJEMPLO 5: Manejo de Errores Globales Mejorado
// ============================================================

/*
this.instance.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    // Categorizar errores
    if (!error.response) {
      // Error de red o timeout
      console.error('Error de red:', error.message)
      return Promise.reject({
        type: 'network_error',
        message: 'No se pudo conectar con el servidor',
        originalError: error,
      })
    }

    const status = error.response.status
    const data = error.response.data as any

    switch (status) {
      case 400:
        // Validación fallida
        return Promise.reject({
          type: 'validation_error',
          message: data.detail || 'Datos inválidos',
          details: data.detail,
        })
      
      case 401:
        // No autorizado
        useAuthStore.getState().clearSession()
        window.location.href = '/auth/login'
        return Promise.reject({
          type: 'auth_error',
          message: 'Sesión expirada',
        })
      
      case 403:
        // Prohibido
        return Promise.reject({
          type: 'permission_error',
          message: 'No tienes permiso para esta acción',
        })
      
      case 404:
        // No encontrado
        return Promise.reject({
          type: 'not_found',
          message: 'El recurso no fue encontrado',
        })
      
      case 500:
      case 502:
      case 503:
        // Error del servidor
        return Promise.reject({
          type: 'server_error',
          message: 'Error del servidor, intenta más tarde',
        })
      
      default:
        return Promise.reject({
          type: 'unknown_error',
          message: data.detail || 'Error desconocido',
          status,
        })
    }
  }
)
*/

// ============================================================
// EJEMPLO 6: Agregar Timeout Dinámico
// ============================================================

/*
this.instance.interceptors.request.use((config) => {
  // Aumentar timeout para ciertas rutas
  if (config.url?.includes('/reportes') || config.url?.includes('/export')) {
    config.timeout = 30000 // 30 segundos para reportes
  } else if (config.url?.includes('/upload')) {
    config.timeout = 60000 // 60 segundos para uploads
  }
  
  return config
})
*/

// ============================================================
// EJEMPLO 7: Cancelar Requests por Tag
// ============================================================

/*
import { CancelToken } from 'axios'

class AxiosClient {
  private cancelTokens: Map<string, CancelToken> = new Map()
  
  // En constructor:
  // this.setupInterceptors()
  
  public cancelByTag(tag: string) {
    const source = this.cancelTokens.get(tag)
    if (source) {
      source.cancel(`Cancelado por tag: ${tag}`)
      this.cancelTokens.delete(tag)
    }
  }
  
  public getClient(): AxiosInstance {
    return this.instance
  }
  
  // Usar así:
  // axiosInstance.get('/api/usuarios', {
  //   cancelToken: new CancelToken(cancel => {
  //     client.cancelTokens.set('usuarios-list', cancel)
  //   })
  // })
  // 
  // Luego cancelar:
  // client.cancelByTag('usuarios-list')
}
*/

// ============================================================
// EJEMPLO 8: Interceptor de Transformación de Datos
// ============================================================

/*
this.instance.interceptors.response.use(
  (response) => {
    // Transformar respuestas (ej: convertir timestamps a Date)
    if (response.data && typeof response.data === 'object') {
      Object.keys(response.data).forEach((key) => {
        const value = response.data[key]
        // Si es una fecha en ISO format, convertir a Date
        if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(value)) {
          response.data[key] = new Date(value)
        }
      })
    }
    return response
  },
  (error) => Promise.reject(error)
)
*/

// ============================================================
// EJEMPLO 9: Rate Limiting en el Cliente
// ============================================================

/*
class RateLimiter {
  private queue: Array<() => void> = []
  private isProcessing = false
  private minDelayMs = 100

  async executeWithLimit(fn: () => Promise<any>) {
    return new Promise((resolve, reject) => {
      this.queue.push(async () => {
        try {
          const result = await fn()
          resolve(result)
        } catch (error) {
          reject(error)
        }
      })
      this.process()
    })
  }

  private async process() {
    if (this.isProcessing || this.queue.length === 0) return

    this.isProcessing = true
    const fn = this.queue.shift()
    
    if (fn) {
      await fn()
      await new Promise((resolve) => setTimeout(resolve, this.minDelayMs))
    }
    
    this.isProcessing = false
    this.process()
  }
}

// Uso:
// const limiter = new RateLimiter()
// limiter.executeWithLimit(() => axiosInstance.get('/api/usuarios'))
*/

// ============================================================
// EJEMPLO 10: Interceptor de Caché Simple
// ============================================================

/*
const cache = new Map<string, { data: any; timestamp: number }>()
const CACHE_TTL = 5 * 60 * 1000 // 5 minutos

this.instance.interceptors.request.use((config) => {
  // Solo cachear GET requests
  if (config.method === 'get') {
    const key = `${config.url}?${new URLSearchParams(config.params).toString()}`
    const cached = cache.get(key)
    
    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
      // Usar caché en lugar de hacer request
      return new Promise((resolve) => {
        resolve({
          data: cached.data,
          status: 200,
          statusText: 'OK (cached)',
          headers: {},
          config,
        } as any)
      })
    }
  }
  
  return config
})

this.instance.interceptors.response.use(
  (response) => {
    // Cachear respuesta exitosa de GET
    if (response.config.method === 'get') {
      const key = `${response.config.url}?${
        new URLSearchParams(response.config.params).toString()
      }`
      cache.set(key, {
        data: response.data,
        timestamp: Date.now(),
      })
    }
    return response
  },
  (error) => Promise.reject(error)
)
*/

export {};
