import AuthGuard from "@/features/auth/AuthGuard";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const LayoutGuestOnly = ({ children }: Props) => {
  return <AuthGuard isPublic>{children}</AuthGuard>;
};

export default LayoutGuestOnly;
