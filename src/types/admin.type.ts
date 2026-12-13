import type { RegisterDTO, UserRole } from "./auth.type";

export interface AdminUserDTO {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  role: UserRole;
  disabled_at: string | null;
  created_at: string;
}

export interface AdminUsersParams {
  search: string;
  role?: UserRole;
  page: number;
}

export interface AdminUsersPage {
  items: AdminUserDTO[];
  total: number;
  page: number;
  totalPages: number;
}

export type CreateAdminDTO = Omit<RegisterDTO, "password">;
