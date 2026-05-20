import { type FormEvent, useCallback, useEffect, useState } from "react";
import * as categoriasApi from "../../../api/categoriasApi";
import type { CategoriaPublic } from "../../../types/api";
import { INPUT_MT_CLASS } from "../../../ui/fieldClasses";
import { CategoriaEditModal } from "./CategoriaEditModal";

export function CategoriasPanel() {
  const [items, setItems] = useState<CategoriaPublic[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [editing, setEditing] = useState<CategoriaPublic | null>(null);

  const refresh = useCallback(async () => {
    setErr(null);
    setLoading(true);
    try {
      const list = await categoriasApi.listCategorias();
      setItems(list);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Error al cargar");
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

  const onCreate = async (e: FormEvent) => {
    e.preventDefault();
    setErr(null);
    try {
      await categoriasApi.createCategoria({
        nombre,
        descripcion: descripcion || undefined,
      });
      setNombre("");
      setDescripcion("");
      await refresh();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Error al crear");
    }
  };

  const onDelete = async (c: CategoriaPublic) => {
    if (!confirm(`¿Eliminar categoría «${c.nombre}»?`)) return;
    setErr(null);
    try {
      await categoriasApi.deleteCategoria(c.id);
      await refresh();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Error al eliminar");
    }
  };

  const afterEditSaved = async () => {
    setEditing(null);
    await refresh();
  };

  return (
    <div className="mx-auto mt-8 w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold text-zinc-900">Categorías</h2>
        <button
          type="button"
          onClick={() => void refresh()}
          className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
        >
          Actualizar
        </button>
      </div>

      {err ? (
        <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
          {err}
        </p>
      ) : null}

      <form
        onSubmit={onCreate}
        className="mt-4 grid gap-3 rounded-xl border border-zinc-200 bg-zinc-50/80 p-4 sm:grid-cols-2"
      >
        <label className="block text-sm font-medium text-zinc-700 sm:col-span-1">
          Nombre
          <input
            className={INPUT_MT_CLASS}
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            placeholder="Ej. Electrónica"
          />
        </label>
        <label className="block text-sm font-medium text-zinc-700 sm:col-span-1">
          Descripción (opcional)
          <input
            className={INPUT_MT_CLASS}
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            placeholder="Opcional"
          />
        </label>
        <div className="sm:col-span-2">
          <button
            type="submit"
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
          >
            Crear categoría
          </button>
        </div>
      </form>

      {loading ? (
        <p className="mt-6 text-center text-sm text-zinc-500">Cargando…</p>
      ) : items.length === 0 ? (
        <p className="mt-6 text-center text-sm text-zinc-500">
          No hay categorías. Creá la primera arriba.
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-zinc-200">
          {items.map((c) => (
            <li
              key={c.id}
              className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="text-left">
                <p className="font-medium text-zinc-900">{c.nombre}</p>
                <p className="text-sm text-zinc-500">{c.descripcion || "—"}</p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(c)}
                  className="rounded-lg border border-zinc-300 px-3 py-1 text-sm text-zinc-700 hover:bg-zinc-50"
                >
                  Editar
                </button>
                <button
                  type="button"
                  onClick={() => void onDelete(c)}
                  className="rounded-lg border border-red-200 px-3 py-1 text-sm text-red-700 hover:bg-red-50"
                >
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {editing ? (
        <CategoriaEditModal
          key={editing.id}
          categoria={editing}
          onClose={() => setEditing(null)}
          onSaved={() => void afterEditSaved()}
        />
      ) : null}
    </div>
  );
}
