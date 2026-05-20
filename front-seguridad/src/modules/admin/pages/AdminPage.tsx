import { AdminUsuariosPanel } from "../components/AdminUsuariosPanel";
import { useAuthStore } from "../../../stores/useAuthStore";

/**
 * Página de Administración - Módulo Admin
 * Solo accesible para usuarios con rol admin
 */
export function AdminPage() {
  const user = useAuthStore((s) => s.user);

  return (
    <div className="space-y-6 py-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-zinc-900">Administración</h1>
        <p className="mt-2 text-zinc-600">
          Gestiona usuarios y configuraciones del sistema
        </p>
      </div>

      {user && <AdminUsuariosPanel currentUserId={user.id} />}
    </div>
  );
}
