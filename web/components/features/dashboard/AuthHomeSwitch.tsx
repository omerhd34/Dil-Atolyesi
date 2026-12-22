"use client";

import { useEffect } from "react";
import { DashboardHomeLoading } from "@/components/features/dashboard/DashboardHomeLoading";
import { useSessionHint } from "@/components/providers/SessionHintProvider";
import { useRouter } from "@/i18n/navigation";
import { WORKSHOP_PATH } from "@/lib/appPaths";
import { useAuthStore } from "@/store/authStore";

type AuthHomeSwitchProps = {
  children: React.ReactNode;
};

export function AuthHomeSwitch({ children }: AuthHomeSwitchProps) {
  const status = useAuthStore((state) => state.status);
  const sessionHint = useSessionHint();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") {
      router.replace(WORKSHOP_PATH);
    }
  }, [router, status]);

  if (status === "authenticated" || (status === "unknown" && sessionHint)) {
    return <DashboardHomeLoading />;
  }

  return children;
}
