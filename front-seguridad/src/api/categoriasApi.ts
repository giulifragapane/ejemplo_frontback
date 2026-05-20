import apiClient from "./axiosInstance";
import type {
  CategoriaCreatePayload,
  CategoriaPublic,
  CategoriaUpdatePayload,
} from "../types/api";

const BASE = "/categorias";

export async function listCategorias(): Promise<CategoriaPublic[]> {
  const response = await apiClient.get<CategoriaPublic[]>(`${BASE}/`);
  return response.data;
}

export async function getCategoria(id: number): Promise<CategoriaPublic> {
  const response = await apiClient.get<CategoriaPublic>(`${BASE}/${id}`);
  return response.data;
}

export async function createCategoria(
  body: CategoriaCreatePayload,
): Promise<CategoriaPublic> {
  const response = await apiClient.post<CategoriaPublic>(`${BASE}/`, body);
  return response.data;
}

export async function updateCategoria(
  id: number,
  body: CategoriaUpdatePayload,
): Promise<CategoriaPublic> {
  const response = await apiClient.patch<CategoriaPublic>(
    `${BASE}/${id}`,
    body,
  );
  return response.data;
}

export async function deleteCategoria(id: number): Promise<void> {
  await apiClient.delete(`${BASE}/${id}`);
}
