import { Navigate, useLocation } from "react-router-dom";
import { getCurrentUser } from "@/lib/storage";

interface Props {
  children: React.ReactNode;
  requireOnboarded?: boolean;
}

export const ProtectedRoute = ({ children, requireOnboarded = true }: Props) => {
  const user = getCurrentUser();
  const location = useLocation();

  if (!user) return <Navigate to="/auth" replace state={{ from: location }} />;
  if (requireOnboarded && !user.onboarded) return <Navigate to="/onboarding" replace />;
  return <>{children}</>;
};
