import { api } from "@/api/api";
import type {
  AdminActionsPage,
  AdminActionsParams,
  AdminUserDTO,
  AdminUsersFilter,
  AdminUsersPage,
  AdminUsersParams,
  CreateAdminDTO,
  DisableUserPayload,
} from "@/types/admin.type";
import type { UserRole } from "@/types/auth.type";
import type { AdminStatsDTO } from "@/types/stats.type";

const filterQuery = (filter: AdminUsersFilter) => {
  if (filter === "disabled") return { status: "disabled" };
  if (filter === "all") return {};
  return { role: filter };
};

export const adminService = {
  getUsers: async ({
    search,
    filter,
    page,
  }: AdminUsersParams): Promise<AdminUsersPage> => {
    const { data } = await api.get<AdminUsersPage>("/admin/users", {
      params: { search: search || undefined, ...filterQuery(filter), page },
    });
    return data;
  },

  createAdmin: async (payload: CreateAdminDTO): Promise<AdminUserDTO> => {
    const { data } = await api.post<AdminUserDTO>("/admin/users", payload);
    return data;
  },

  setRole: async (id: string, role: UserRole): Promise<AdminUserDTO> => {
    const { data } = await api.patch<AdminUserDTO>(`/admin/users/${id}/role`, {
      role,
    });
    return data;
  },

  disableUser: async (
    id: string,
    payload: DisableUserPayload,
  ): Promise<AdminUserDTO> => {
    const { data } = await api.patch<AdminUserDTO>(
      `/admin/users/${id}/disable`,
      payload,
    );
    return data;
  },

  enableUser: async (id: string): Promise<AdminUserDTO> => {
    const { data } = await api.patch<AdminUserDTO>(`/admin/users/${id}/enable`);
    return data;
  },

  getActions: async ({
    search,
    action,
    targetUserId,
    page,
  }: AdminActionsParams): Promise<AdminActionsPage> => {
    const { data } = await api.get<AdminActionsPage>("/admin/actions", {
      params: {
        search: search || undefined,
        action: action ?? undefined,
        targetUserId: targetUserId ?? undefined,
        page,
      },
    });
    return data;
  },

  getStats: async (): Promise<AdminStatsDTO> => {
    const { data } = await api.get<AdminStatsDTO>("/admin/stats");
    return data;
  },
};
