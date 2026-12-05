import { useAuthStore } from "@/store/useAuthStore";

const useIsAdmin = () => useAuthStore((state) => state.user?.role === "admin");

export default useIsAdmin;
