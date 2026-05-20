import apiClient from "./axiosInstance";
import type { UserPublic } from "../types/api";

const BASE = "/auth/admin/usuarios";

export async function listAdminUsuarios(): Promise<UserPublic[]> {
  const response = await apiClient.get<UserPublic[]>(BASE);
  return response.data;
}

export async function desactivarUsuario(userId: number): Promise<UserPublic> {
  const response = await apiClient.post<UserPublic>(
    `${BASE}/${userId}/desactivar`,
  );
  return response.data;
}

export async function activarUsuario(userId: number): Promise<UserPublic> {
  const response = await apiClient.post<UserPublic>(
    `${BASE}/${userId}/activar`,
  );
  return response.data;
}
