// 📝 EJEMPLO: Cómo agregar un nuevo módulo
// 
// Seguir estos pasos para agregar un nuevo módulo/feature a la app

// ============================================================
// PASO 1: Crear la estructura de carpetas
// ============================================================
// 
// src/modules/reportes/
// ├── pages/
// │   └── ReportesPage.tsx
// ├── components/
// │   ├── ReportesList.tsx
// │   └── ReporteFilters.tsx
// ├── hooks/
// │   └── useReportes.ts
// ├── types/
// │   └── index.ts
// ├── services/
// │   └── reportesService.ts
// └── index.ts

// ============================================================
// PASO 2: Crear la página principal
// ============================================================

// src/modules/reportes/pages/ReportesPage.tsx
/*
import { ReportesList } from '../components/ReportesList'
import { ReporteFilters } from '../components/ReporteFilters'

export function ReportesPage() {
  return (
    <div className="space-y-6 py-8">
      <h1 className="text-3xl font-bold">Reportes</h1>
      <ReporteFilters />
      <ReportesList />
    </div>
  )
}
*/

// ============================================================
// PASO 3: Crear componentes del módulo
// ============================================================

// src/modules/reportes/components/ReportesList.tsx
/*
import { useReportes } from '../hooks/useReportes'

export function ReportesList() {
  const { reportes, loading, error } = useReportes()

  if (loading) return <div>Cargando...</div>
  if (error) return <div>Error: {error}</div>
  if (!reportes.length) return <div>Sin reportes</div>

  return (
    <div className="space-y-4">
      {reportes.map(reporte => (
        <div key={reporte.id} className="p-4 border rounded">
          <h3>{reporte.title}</h3>
          <p>{reporte.description}</p>
        </div>
      ))}
    </div>
  )
}
*/

// ============================================================
// PASO 4: Crear custom hook si es necesario
// ============================================================

// src/modules/reportes/hooks/useReportes.ts
/*
import { useState, useEffect } from 'react'
import { getReportes } from '../services/reportesService'
import type { Reporte } from '../types'

export function useReportes() {
  const [reportes, setReportes] = useState<Reporte[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getReportes()
        setReportes(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error')
      } finally {
        setLoading(false)
      }
    }
    void load()
  }, [])

  return { reportes, loading, error }
}
*/

// ============================================================
// PASO 5: Crear tipos si es necesario
// ============================================================

// src/modules/reportes/types/index.ts
/*
export interface Reporte {
  id: number
  title: string
  description: string
  createdAt: string
}
*/

// ============================================================
// PASO 6: Crear servicios/API si es necesario
// ============================================================

// src/modules/reportes/services/reportesService.ts
/*
import { api } from '@/lib/api'

export async function getReportes() {
  const response = await api.get('/reportes')
  return response.json()
}

export async function createReporte(data: any) {
  const response = await api.post('/reportes', { body: JSON.stringify(data) })
  return response.json()
}
*/

// ============================================================
// PASO 7: Agregar exports al index del módulo
// ============================================================

// src/modules/reportes/index.ts
/*
export * from './pages/ReportesPage'
export * from './components/ReportesList'
export * from './components/ReporteFilters'
export * from './hooks/useReportes'
export type * from './types'
*/

// ============================================================
// PASO 8: Agregar rutas en el router
// ============================================================

// src/router/appRouter.tsx
// Agregar lo siguiente en el array de children de las rutas protegidas:
/*
{
  path: 'reportes',
  element: (
    <PrivateRoute requiredRole="admin"> {/* opcional */}
      <ReportesPage />
    </PrivateRoute>
  ),
}
*/

// ============================================================
// PASO 9: Agregar enlace al dashboard o navegación
// ============================================================

// src/modules/dashboard/pages/DashboardPage.tsx
// Agregar algo como:
/*
<a
  href="/reportes"
  className="rounded-lg border border-zinc-200 bg-white p-6 hover:shadow-md"
>
  <h2 className="text-lg font-semibold">Reportes</h2>
  <p className="text-sm text-zinc-600">Ver y generar reportes</p>
</a>
*/

// ============================================================
// PASO 10: Listo! ✨
// ============================================================
// 
// Tu nuevo módulo está funcionando!
// 
// Beneficios de esta estructura:
// ✅ Código organizado y modular
// ✅ Fácil de mantener y escalar
// ✅ Componentes reutilizables
// ✅ Lógica separada de la presentación
// ✅ Fácil de testear
// ✅ Estructura consistente en toda la app

// ============================================================
// TIPS Y MEJORES PRÁCTICAS
// ============================================================
//
// 1. Nomenclatura:
//    - Pages: PascalCase + "Page" (ej: ReportesPage.tsx)
//    - Components: PascalCase (ej: ReportesList.tsx)
//    - Hooks: camelCase + "use" (ej: useReportes.ts)
//    - Services: camelCase + Service (ej: reportesService.ts)
//
// 2. Imports:
//    - Importa desde '../' en el mismo módulo
//    - Importa desde '@/' para fuera del módulo
//    - Usa los exports en index.ts
//
// 3. Estilos:
//    - Usa Tailwind classes como en el resto de la app
//    - Mantén consistencia visual
//
// 4. API calls:
//    - Crea funciones en services/
//    - Usa custom hooks para la lógica de carga
//    - Maneja errores apropiadamente
//
// 5. Estado:
//    - Zustand para estado global (autenticación, etc)
//    - useState para estado local del componente
//    - Custom hooks para lógica reutilizable
//
// 6. TypeScript:
//    - Define tipos en types/
//    - Usa interfaces para props
//    - Sé explícito con tipos de retorno

export {}
