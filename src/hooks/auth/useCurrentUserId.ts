import { useAuthStore } from "@/store/useAuthStore";

const useCurrentUserId = (): string | undefined =>
  useAuthStore((state) => (state.user ? String(state.user.id) : undefined));

export default useCurrentUserId;
