import { adminService } from "@/services/admin.service";
import type { AdminActionsParams } from "@/types/admin.type";
import { getErrorMessage } from "@/utils/getErrorMessage.util";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

export const ADMIN_ACTIONS_KEY = ["adminActions"];

export const useAdminActions = (params: AdminActionsParams) => {
  const query = useQuery({
    queryKey: [...ADMIN_ACTIONS_KEY, params],
    queryFn: () => adminService.getActions(params),
    placeholderData: keepPreviousData,
  });

  return {
    data: query.data,
    isLoading: query.isLoading,
    isRefreshing: query.isPlaceholderData,
    error: query.error
      ? getErrorMessage(query.error, "Nu s-a putut încărca istoricul")
      : "",
    refetch: query.refetch,
  };
};
