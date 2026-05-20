/**
 * GUÍA RÁPIDA: Axios e Interceptores
 *
 * Resumen de cambios para comenzar a usar axios
 */

// ============================================================
// 1. INSTALAR DEPENDENCIAS
// ============================================================
// pnpm install
// (Axios ya está en package.json)

// ============================================================
// 2. IMPORTAR EN COMPONENTES
// ============================================================
import axiosInstance from "@/lib/axiosInstance";

// ============================================================
// 3. HACER REQUESTS
// ============================================================

// GET
const usuarios = await axiosInstance.get("/api/v1/usuarios");
console.log(usuarios.data);

// POST
const nuevoUsuario = await axiosInstance.post("/api/v1/usuarios", {
  name: "Juan",
  email: "juan@example.com",
});

// PUT
await axiosInstance.put("/api/v1/usuarios/1", {
  name: "Juan Actualizado",
});

// PATCH
await axiosInstance.patch("/api/v1/usuarios/1", {
  name: "Juan Actualizado",
});

// DELETE
await axiosInstance.delete("/api/v1/usuarios/1");

// ============================================================
// 4. MANEJO DE ERRORES
// ============================================================
import { AxiosError } from "axios";
import { parseAxiosError } from "@/lib/parseApiError";

try {
  await axiosInstance.get("/api/v1/usuarios");
} catch (error) {
  if (error instanceof AxiosError) {
    const message = parseAxiosError(error);
    console.error(message);
  }
}

// ============================================================
// 5. CARACTERÍSTICAS AUTOMÁTICAS
// ============================================================

// ✅ Cookies incluidas automáticamente
// ✅ Timeout de 10 segundos
// ✅ Headers por defecto (Content-Type, Accept)
// ✅ Error 401 manejado automáticamente:
//    - Limpia sesión
//    - Redirige a /auth/login

// ============================================================
// 6. INTERCEPTORES DISPONIBLES
// ============================================================

// Interceptor de Request (antes de enviar)
// - Transformar config
// - Agregar headers
// - Agregar tokens

// Interceptor de Response (después de recibir)
// - Transformar datos
// - Manejar errores
// - Limpiar sesión en 401

// ============================================================
// 7. EJEMPLOS DE USO EN COMPONENTES
// ============================================================

// Ejemplo 1: Custom Hook
import { useState, useEffect } from "react";

function useApi(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axiosInstance
      .get(url)
      .then((res) => setData(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [url]);

  return { data, loading, error };
}

// Uso:
// const { data: usuarios, loading, error } = useApi('/api/v1/usuarios')

// Ejemplo 2: En un evento
async function handleCreateUsuario(formData) {
  try {
    const response = await axiosInstance.post("/api/v1/usuarios", formData);
    console.log("Usuario creado:", response.data);
  } catch (error) {
    console.error("Error:", error.message);
  }
}

// Ejemplo 3: Con mensajes de error mejorados
import { parseAxiosError } from "@/lib/parseApiError";

async function handleCreateUsuario(formData) {
  try {
    const response = await axiosInstance.post("/api/v1/usuarios", formData);
    console.log("Éxito:", response.data);
  } catch (error) {
    if (error instanceof AxiosError) {
      const message = parseAxiosError(error);
      showError(message);
    }
  }
}

// ============================================================
// 8. CONFIGURACIÓN AVANZADA
// ============================================================

// Si necesitas personalizar axios:
// 1. Ver EJEMPLOS_AXIOS_AVANZADO.ts
// 2. Copiar código al inicio de setupInterceptors()
// 3. Ejemplos disponibles:
//    - Logueo de requests/responses
//    - Agregar tokens Bearer
//    - Reintentos automáticos
//    - Rate limiting
//    - Caché
//    - Y más...

// ============================================================
// 9. DOCUMENTACIÓN COMPLETA
// ============================================================

// Para más información, ver:
// - AXIOS_INTERCEPTORS.md - Guía detallada
// - IMPLEMENTACION_AXIOS.md - Resumen de cambios
// - EJEMPLOS_AXIOS_AVANZADO.ts - Ejemplos avanzados

// ============================================================
// 10. COMPARACIÓN: ANTES vs DESPUÉS
// ============================================================

// ANTES (Fetch API):
// const res = await fetch('/api/v1/usuarios', {
//   method: 'POST',
//   credentials: 'include',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify(data),
// })
// if (!res.ok) throw new Error(await parseApiError(res))
// return await res.json()

// DESPUÉS (Axios):
// const response = await axiosInstance.post('/api/v1/usuarios', data)
// return response.data

// ✅ Más limpio
// ✅ Interceptores incluidos
// ✅ Errores manejados automáticamente
// ✅ Menos código boilerplate

export {};
