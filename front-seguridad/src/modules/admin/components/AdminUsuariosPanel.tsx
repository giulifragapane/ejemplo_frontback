import { useCallback, useEffect, useState } from "react";
import * as adminApi from "../../../api/adminUsuariosApi";
import type { UserPublic } from "../../../types/api";

type Props = {
  /** Usuario autenticado (para no permitir desactivarse a sí mismo). */
  currentUserId: number;
};

export function AdminUsuariosPanel({ currentUserId }: Props) {
  const [items, setItems] = useState<UserPublic[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);

  const refresh = useCallback(async () => {
    setErr(null);
    setLoading(true);
    try {
      const list = await adminApi.listAdminUsuarios();
      setItems(list);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Error al cargar usuarios");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => {
      void refresh();
    }, 0);
    return () => window.clearTimeout(t);
  }, [refresh]);

  const runAction = async (
    userId: number,
    action: "activar" | "desactivar",
  ) => {
    setErr(null);
    setBusyId(userId);
    try {
      if (action === "desactivar") await adminApi.desactivarUsuario(userId);
      else await adminApi.activarUsuario(userId);
      await refresh();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Error al actualizar usuario");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <section className="mx-auto mt-8 w-full max-w-3xl rounded-2xl border border-amber-200/90 bg-amber-50/40 p-6 text-left shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-zinc-900">
            Administración · Usuarios
          </h2>
          <p className="text-sm text-zinc-600">
            Activar o desactivar cuentas (solo rol admin).
          </p>
        </div>
        <button
          type="button"
          onClick={() => void refresh()}
          className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
        >
          Actualizar
        </button>
      </div>

      {err ? (
        <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
          {err}
        </p>
      ) : null}

      {loading ? (
        <p className="mt-6 text-center text-sm text-zinc-500">
          Cargando usuarios…
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-zinc-200">
          {items.map((u) => {
            const isSelf = u.id === currentUserId;
            const pending = busyId === u.id;
            return (
              <li
                key={u.id}
                className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-medium text-zinc-900">
                    {u.full_name}{" "}
                    <span className="text-sm font-normal text-zinc-500">
                      (@{u.username})
                    </span>
                  </p>
                  <p className="text-sm text-zinc-500">
                    {u.email} · rol{" "}
                    <span className="font-medium text-violet-600">
                      {u.role}
                    </span>
                    {u.disabled ? (
                      <span className="ml-2 rounded bg-red-100 px-1.5 py-0.5 text-xs font-medium text-red-800">
                        Inactivo
                      </span>
                    ) : (
                      <span className="ml-2 rounded bg-emerald-100 px-1.5 py-0.5 text-xs font-medium text-emerald-800">
                        Activo
                      </span>
                    )}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {u.disabled ? (
                    <button
                      type="button"
                      disabled={pending}
                      onClick={() => void runAction(u.id, "activar")}
                      className="rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
                    >
                      {pending ? "…" : "Activar"}
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={pending || isSelf}
                      title={
                        isSelf
                          ? "No podés desactivar tu propia cuenta desde aquí"
                          : undefined
                      }
                      onClick={() => void runAction(u.id, "desactivar")}
                      className="rounded-lg border border-red-300 bg-white px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {pending ? "…" : "Desactivar"}
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
