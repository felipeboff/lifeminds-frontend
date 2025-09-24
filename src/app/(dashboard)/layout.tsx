import { AppSidebar } from "@/components/AppSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AuthGuard from "@/features/auth/AuthGuard";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const LayoutDashboard = ({ children }: Props) => {
  return (
    <AuthGuard>
      <SidebarProvider>
        <AppSidebar />
        <main className="w-full">
          <SidebarTrigger />
          {children}
        </main>
      </SidebarProvider>
    </AuthGuard>
  );
};

export default LayoutDashboard;
