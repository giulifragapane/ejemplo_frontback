/**
 * Página de Dashboard - Página principal después del login
 */
export function DashboardPage() {
  return (
    <div className="space-y-6 py-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-zinc-900">Panel Principal</h1>
        <p className="mt-2 text-zinc-600">Bienvenido a tu panel de control</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Card Categorías */}
        <a
          href="/categorias"
          className="rounded-lg border border-zinc-200 bg-white p-6 hover:border-zinc-400 hover:shadow-md transition-all"
        >
          <h2 className="text-lg font-semibold text-zinc-900">Categorías</h2>
          <p className="mt-1 text-sm text-zinc-600">
            Manage product categories
          </p>
        </a>

        {/* Card Admin - Solo para admins */}
        <a
          href="/admin"
          className="rounded-lg border border-zinc-200 bg-white p-6 hover:border-zinc-400 hover:shadow-md transition-all"
        >
          <h2 className="text-lg font-semibold text-zinc-900">
            Administración
          </h2>
          <p className="mt-1 text-sm text-zinc-600">
            Manage users and system settings
          </p>
        </a>
      </div>
    </div>
  );
}
