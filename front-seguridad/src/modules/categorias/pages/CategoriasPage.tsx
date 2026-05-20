import { CategoriasPanel } from "../components/CategoriasPanel";

/**
 * Página de Categorías - Módulo Categorías
 */
export function CategoriasPage() {
  return (
    <div className="space-y-6 py-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-zinc-900">Categorías</h1>
        <p className="mt-2 text-zinc-600">
          Gestiona las categorías de productos
        </p>
      </div>

      <CategoriasPanel />
    </div>
  );
}
