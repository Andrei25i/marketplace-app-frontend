import type { AdminActionType } from "./admin.type";

export type AdminStatsSeries = "ads" | "users" | "messages";

export interface AdminStatsDaily {
  date: string;
  users: number;
  ads: number;
  messages: number;
}

export interface AdminStatsDTO {
  totals: {
    users: number;
    new_users_30d: number;
    active_users_7d: number;
    active_ads: number;
    new_ads_30d: number;
    messages_30d: number;
  };
  daily: AdminStatsDaily[];
  ads_by_category: { name: string; count: number }[];
  top_cities: { city: string; count: number }[];
  reviews: {
    total: number;
    average: number | null;
    distribution: { rating: number; count: number }[];
  };
  moderation_30d: { action: AdminActionType; count: number }[];
}
