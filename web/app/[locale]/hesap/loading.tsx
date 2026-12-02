import { WorkshopAccountLoading } from "@/components/features/auth/WorkshopAccountLoading";
import { isGoogleAuthConfigured } from "@/lib/server/auth/googleEnv";

export default function HesapRouteLoading() {
  return (
    <WorkshopAccountLoading googleAuthEnabled={isGoogleAuthConfigured()} />
  );
}
