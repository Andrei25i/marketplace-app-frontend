import type { RegisterDTO, UserRole } from "./auth.type";

export interface AdminUserDTO {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  role: UserRole;
  disabled_at: string | null;
  disabled_reason: string | null;
  created_at: string;
}

export type AdminUsersFilter = "all" | "admin" | "user" | "disabled";

export interface AdminUsersParams {
  search: string;
  filter: AdminUsersFilter;
  page: number;
}

export interface AdminUsersPage {
  items: AdminUserDTO[];
  total: number;
  page: number;
  totalPages: number;
}

export type CreateAdminDTO = Omit<RegisterDTO, "password">;

export type AccountDisableReason =
  "fraud" | "spam" | "abuse" | "prohibited" | "other";

export const ACCOUNT_DISABLE_REASONS = [
  { value: "fraud", label: "Fraudă sau tentativă de înșelăciune" },
  { value: "spam", label: "Spam sau anunțuri repetate" },
  { value: "abuse", label: "Comportament abuziv sau hărțuire" },
  { value: "prohibited", label: "Vânzare de produse sau servicii interzise" },
  { value: "other", label: "Alt motiv" },
] as const satisfies ReadonlyArray<{
  value: AccountDisableReason;
  label: string;
}>;

export const ACCOUNT_DISABLE_NOTE_MAX = 400;

export type DisableUserPayload = {
  reason: AccountDisableReason;
  note?: string;
};

export const ADMIN_ACTION_TYPES = [
  "ad_delete",
  "user_disable",
  "user_enable",
  "role_grant",
  "role_revoke",
  "admin_create",
] as const;

export type AdminActionType = (typeof ADMIN_ACTION_TYPES)[number];

export type TargetUserStatus = "active" | "disabled" | "deleted";

export interface AdminActionDTO {
  id: string;
  action: AdminActionType;
  actor_id: string | null;
  actor_name: string;
  target_user_id: string | null;
  target_user_name: string | null;
  target_user_email: string | null;
  target_user_status: TargetUserStatus;
  ad_id: string | null;
  ad_title: string | null;
  reason: string | null;
  note: string | null;
  created_at: string;
}

export interface AdminActionsParams {
  search: string;
  action: AdminActionType | null;
  targetUserId: string | null;
  page: number;
}

export interface AdminActionsPage {
  items: AdminActionDTO[];
  total: number;
  page: number;
  totalPages: number;
  target_user: { id: string; name: string } | null;
}
