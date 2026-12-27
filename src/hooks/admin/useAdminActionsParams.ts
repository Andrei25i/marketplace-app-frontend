import {
  ADMIN_ACTION_TYPES,
  type AdminActionType,
  type AdminActionsParams,
} from "@/types/admin.type";
import { useSearchParams } from "react-router-dom";

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const parseAction = (value: string | null): AdminActionType | null =>
  ADMIN_ACTION_TYPES.find((type) => type === value) ?? null;

const parseTargetUserId = (value: string | null) =>
  value && UUID_RE.test(value) ? value : null;

const parsePage = (value: string | null) => {
  const page = Number(value);
  return Number.isInteger(page) && page >= 1 ? page : 1;
};

const useAdminActionsParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const params: AdminActionsParams = {
    search: searchParams.get("search") ?? "",
    action: parseAction(searchParams.get("action")),
    targetUserId: parseTargetUserId(searchParams.get("targetUserId")),
    page: parsePage(searchParams.get("page")),
  };

  const setParams = (next: AdminActionsParams) => {
    const updated = new URLSearchParams();
    if (next.search) updated.set("search", next.search);
    if (next.action) updated.set("action", next.action);
    if (next.targetUserId) updated.set("targetUserId", next.targetUserId);
    if (next.page > 1) updated.set("page", String(next.page));
    setSearchParams(updated, { replace: true });
  };

  return { params, setParams };
};

export default useAdminActionsParams;
