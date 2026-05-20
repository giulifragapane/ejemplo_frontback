import { type FormEvent, useState } from "react";
import * as categoriasApi from "../../../api/categoriasApi";
import type { CategoriaPublic } from "../../../types/api";
import { INPUT_MT_CLASS } from "../../../ui/fieldClasses";

type Props = {
  categoria: CategoriaPublic;
  onClose: () => void;
  onSaved: () => void;
};

export function CategoriaEditModal({ categoria, onClose, onSaved }: Props) {
  const [editNombre, setEditNombre] = useState(categoria.nombre);
  const [editDesc, setEditDesc] = useState(categoria.descripcion);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErr(null);
    const body: { nombre?: string; descripcion?: string } = {};
    if (editNombre !== categoria.nombre) body.nombre = editNombre;
    if (editDesc !== categoria.descripcion) body.descripcion = editDesc;
    if (Object.keys(body).length === 0) {
      onClose();
      return;
    }
    setSaving(true);
    try {
      await categoriasApi.updateCategoria(categoria.id, body);
      onSaved();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Error al actualizar");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      role="dialog"
      aria-modal="true"
    >
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-xl"
      >
        <h3 className="text-base font-semibold text-zinc-900">
          Editar categoría
        </h3>
        {err ? (
          <p className="mt-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
            {err}
          </p>
        ) : null}
        <label className="mt-3 block text-sm font-medium text-zinc-700">
          Nombre
          <input
            className={INPUT_MT_CLASS}
            value={editNombre}
            onChange={(e) => setEditNombre(e.target.value)}
            required
          />
        </label>
        <label className="mt-2 block text-sm font-medium text-zinc-700">
          Descripción
          <input
            className={INPUT_MT_CLASS}
            value={editDesc}
            onChange={(e) => setEditDesc(e.target.value)}
          />
        </label>
        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            className="rounded-lg px-3 py-2 text-sm text-zinc-600 hover:bg-zinc-100"
            onClick={onClose}
            disabled={saving}
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700 disabled:opacity-60"
          >
            {saving ? "Guardando…" : "Guardar"}
          </button>
        </div>
      </form>
    </div>
  );
}
