import type { AdminActionType } from "@/types/admin.type";
import {
  IconShieldCheck,
  IconShieldOff,
  IconTrash,
  IconUserCheck,
  IconUserOff,
  IconUserPlus,
  type TablerIcon,
} from "@tabler/icons-react";

type AdminActionMeta = {
  label: string;
  color: string;
  icon: TablerIcon;
};

export const ADMIN_ACTION_META: Record<AdminActionType, AdminActionMeta> = {
  ad_delete: { label: "Anunț șters", color: "orange", icon: IconTrash },
  user_disable: { label: "Cont dezactivat", color: "red", icon: IconUserOff },
  user_enable: { label: "Cont reactivat", color: "green", icon: IconUserCheck },
  role_grant: {
    label: "Admin adăugat",
    color: "yellow",
    icon: IconShieldCheck,
  },
  role_revoke: { label: "Admin eliminat", color: "gray", icon: IconShieldOff },
  admin_create: { label: "Admin creat", color: "yellow", icon: IconUserPlus },
};

export const actionsCountLabel = (count: number) => {
  if (count === 1) return "1 acțiune";
  const rest = count % 100;
  return rest >= 1 && rest <= 19 ? `${count} acțiuni` : `${count} de acțiuni`;
};
