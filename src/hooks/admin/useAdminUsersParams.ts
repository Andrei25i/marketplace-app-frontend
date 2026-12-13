import type { AdminUsersParams } from "@/types/admin.type";
import type { UserRole } from "@/types/auth.type";
import { useSearchParams } from "react-router-dom";

const ALL_ROLES = "all";
const DEFAULT_ROLE: UserRole = "admin";

const parseRole = (value: string | null): UserRole | undefined => {
  if (value === ALL_ROLES) return undefined;
  return value === "admin" || value === "user" ? value : DEFAULT_ROLE;
};

const parsePage = (value: string | null) => {
  const page = Number(value);
  return Number.isInteger(page) && page >= 1 ? page : 1;
};

const useAdminUsersParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const params: AdminUsersParams = {
    search: searchParams.get("search") ?? "",
    role: parseRole(searchParams.get("role")),
    page: parsePage(searchParams.get("page")),
  };

  const setParams = (next: AdminUsersParams) => {
    const updated = new URLSearchParams();
    if (next.search) updated.set("search", next.search);
    if (next.role !== DEFAULT_ROLE) updated.set("role", next.role ?? ALL_ROLES);
    if (next.page > 1) updated.set("page", String(next.page));
    setSearchParams(updated, { replace: true });
  };

  return { params, setParams };
};

export default useAdminUsersParams;
