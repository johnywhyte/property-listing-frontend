"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { usePathname } from "next/navigation";
import { Fragment } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
} from "@/components/ui/sidebar";
import SidebarItem2 from "./SidebarItem2";
// import Folder from "@/icons/folder";
import {
  House,
  HousePlus,
  FileCheck,
  ClipboardPlus,
  LayoutDashboard,
} from "lucide-react";
import Image from "next/image";

export interface SidebarProps {
  label: string;
  path: string;
  icon?: React.ReactNode;
  active?: boolean;
  segment?: string;
  items?: SidebarProps[];
  onClick?: () => void;
}

const AppSidebar = () => {
  const pathname = usePathname();
  const isLoading = false; // Remove auth integration, set as needed

  // Define your simplified sidebar items
  const sideNavigation: SidebarProps[] = [
    {
      label: "Dashboard",
      path: "/",
      icon: <LayoutDashboard />,
      active: pathname === "/admin",
    },
    {
      label: "Add Properties",
      path: "/properties/create",
      icon: <HousePlus />,
      active: pathname === "/admin/properties/create",
    },
    {
      label: "Properties",
      path: "/properties",
      icon: <House />,
      active: pathname === "/admin/properties",
    },

    {
      label: "Add Tasks",
      path: "/tasks/create",
      icon: <ClipboardPlus />,
      active: pathname === "/admin/tasks/create",
    },

    {
      label: "Tasks",
      path: "/tasks",
      icon: <FileCheck />,
      active: pathname === "/admin/tasks",
    },
  ];

  const skeletons = Array.from({ length: 2 }, (_, index) => (
    <Fragment key={index}>
      <Skeleton className="mb-3 mt-8 h-3.5 w-[70px] bg-gray-200/20" />
      <Skeleton className="my-2 h-6 w-full bg-gray-50/40" />
    </Fragment>
  ));

  return (
    <Sidebar className="z-50">
      <SidebarHeader>
        <div className="m-2 rounded-xl bg-white/10 p-4">
          {isLoading ? (
            <Fragment>
              <Skeleton className="mb-2 h-6 w-[180px] bg-gray-50/40" />
              <Skeleton className="h-4 w-[150px] bg-gray-50/40" />
            </Fragment>
          ) : (
            <h2 className="text-white font-semibold">
              <Image
                src="/nosbaan_logo.jpg"
                alt="Nosbaan Logo"
                width={120}
                height={30}
              />
            </h2>
          )}
        </div>
      </SidebarHeader>
      <SidebarContent>
        <ScrollArea className="h-[calc(100vh-8rem)] px-4 py-1">
          {isLoading ? skeletons : <SidebarItem2 items={sideNavigation} />}
        </ScrollArea>
      </SidebarContent>
    </Sidebar>
  );
};

export default AppSidebar;
