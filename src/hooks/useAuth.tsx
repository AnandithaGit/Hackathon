import { useEffect } from "react";
import { useAuthStore } from "@/stores/authStore";

export function useAuth() {
  const { user, loading, login, logout, setLoading } = useAuthStore();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      login(JSON.parse(storedUser));
    }

    setLoading(false);
  }, []);

  return { user, loading, login, logout };
}
