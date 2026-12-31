import { adminService } from "@/services/admin.service";
import { getErrorMessage } from "@/utils/getErrorMessage.util";
import { useQuery } from "@tanstack/react-query";

export const ADMIN_STATS_KEY = ["adminStats"];

export const useAdminStats = () => {
  const query = useQuery({
    queryKey: ADMIN_STATS_KEY,
    queryFn: adminService.getStats,
    staleTime: 60_000,
  });

  return {
    data: query.data,
    isLoading: query.isLoading,
    error: query.error
      ? getErrorMessage(query.error, "Nu s-au putut încărca statisticile.")
      : "",
    refetch: query.refetch,
  };
};
