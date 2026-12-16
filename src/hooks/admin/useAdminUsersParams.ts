import type { AdminUsersFilter, AdminUsersParams } from "@/types/admin.type";
import { useSearchParams } from "react-router-dom";

const FILTERS: readonly AdminUsersFilter[] = [
  "all",
  "admin",
  "user",
  "disabled",
];
const DEFAULT_FILTER: AdminUsersFilter = "admin";

const parseFilter = (value: string | null): AdminUsersFilter =>
  FILTERS.find((filter) => filter === value) ?? DEFAULT_FILTER;

const parsePage = (value: string | null) => {
  const page = Number(value);
  return Number.isInteger(page) && page >= 1 ? page : 1;
};

const useAdminUsersParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const params: AdminUsersParams = {
    search: searchParams.get("search") ?? "",
    filter: parseFilter(searchParams.get("filter")),
    page: parsePage(searchParams.get("page")),
  };

  const setParams = (next: AdminUsersParams) => {
    const updated = new URLSearchParams();
    if (next.search) updated.set("search", next.search);
    if (next.filter !== DEFAULT_FILTER) updated.set("filter", next.filter);
    if (next.page > 1) updated.set("page", String(next.page));
    setSearchParams(updated, { replace: true });
  };

  return { params, setParams };
};

export default useAdminUsersParams;
