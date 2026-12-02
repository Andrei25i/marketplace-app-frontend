import type { Paginated } from "@/types/chat.type";
import { getErrorMessage } from "@/utils/getErrorMessage.util";
import { useInfiniteQuery, type QueryKey } from "@tanstack/react-query";
import { useMemo } from "react";

type UseReviewListOptions<T> = {
  queryKey: QueryKey;
  queryFn: (cursor: string | null) => Promise<Paginated<T>>;
  enabled: boolean;
};

const useReviewList = <T extends { id: string }>({
  queryKey,
  queryFn,
  enabled,
}: UseReviewListOptions<T>) => {
  const query = useInfiniteQuery({
    queryKey,
    queryFn: ({ pageParam }) => queryFn(pageParam),
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    enabled,
    placeholderData: (previousData, previousQuery) =>
      previousQuery?.queryKey[2] === queryKey[2] ? previousData : undefined,
  });

  const reviews = useMemo(() => {
    const seen = new Set<string>();
    return (query.data?.pages ?? [])
      .flatMap((page) => page.items)
      .filter((review) => {
        if (seen.has(review.id)) return false;
        seen.add(review.id);
        return true;
      });
  }, [query.data]);

  return {
    reviews,
    isLoading: query.isLoading,
    isRefreshing: query.isPlaceholderData,
    error: query.error
      ? getErrorMessage(query.error, "Nu s-au putut încărca recenziile.")
      : "",
    refetch: query.refetch,
    fetchNextPage: query.fetchNextPage,
    hasNextPage: query.hasNextPage,
    isFetchingNextPage: query.isFetchingNextPage,
  };
};

export default useReviewList;
