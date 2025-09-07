import AuthGuard from "@/features/auth/AuthGuard";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const LayoutDashboard = ({ children }: Props) => {
  return <AuthGuard>{children}</AuthGuard>;
};

export default LayoutDashboard;
