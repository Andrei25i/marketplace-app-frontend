import { adminService } from "@/services/admin.service";
import type { AdminUsersParams } from "@/types/admin.type";
import type { UserRole } from "@/types/auth.type";
import { getErrorMessage } from "@/utils/getErrorMessage.util";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

export const ADMIN_USERS_KEY = ["adminUsers"];

export const useAdminUsers = (params: AdminUsersParams) => {
  const query = useQuery({
    queryKey: [...ADMIN_USERS_KEY, params],
    queryFn: () => adminService.getUsers(params),
    placeholderData: keepPreviousData,
  });

  return {
    data: query.data,
    isLoading: query.isLoading,
    isRefreshing: query.isPlaceholderData,
    error: query.error
      ? getErrorMessage(query.error, "Nu s-au putut încărca utilizatorii.")
      : "",
    refetch: query.refetch,
  };
};

export const useSetUserRole = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, role }: { id: string; role: UserRole }) =>
      adminService.setRole(id, role),
    onSuccess: (user) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ADMIN_USERS_KEY }),
        queryClient.invalidateQueries({ queryKey: ["publicUser", user.id] }),
      ]),
  });
};
