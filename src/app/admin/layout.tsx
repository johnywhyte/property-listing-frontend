"use client";

// import Support from '@components/admin/Support';
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
// import DashboardWrapper from '@layout/dashboard/DashboardWrapper';
import Header from "@/components/layout/admin/Header";
import { ChildrenProps } from "@/types/base";
import Sidebar from "@/components/layout/admin/Sidebar";

import React from "react";

const Layout: React.FC<ChildrenProps> = ({ children }) => {
  return (
    <SidebarProvider>
      <Sidebar />
      <SidebarInset>
        <main className="relative flex h-screen flex-1 flex-col bg-[#F9F9F9]">
          <Header />
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default Layout;
