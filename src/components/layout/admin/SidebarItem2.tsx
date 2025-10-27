"use client";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { Fragment, ReactNode, memo } from "react";

interface ItemProps {
  label: string;
  path: string;
  icon?: ReactNode;
  active?: boolean;
  segment?: string;
  items?: ItemsProps[];
  onClick?: () => void;
}

interface ItemsProps {
  label: string;
  path: string;
  icon?: ReactNode;
  active?: boolean;
  segment?: string;
  onClick?: () => void;
}

export function SidebarItem2({ items }: { items: ItemProps[] }) {
  const segment = useSelectedLayoutSegment();
  // const pathname = usePathname();
  // const isActive = segment && pathname.includes(segment);
  return (
    <SidebarGroup>
      <SidebarMenu>
        {items.map((item) => {
          // Check if the item has sub-items
          if (item.items && item.items.length > 0) {
            return (
              <Collapsible
                key={item.label}
                asChild
                defaultOpen={item.active}
                className="group/collapsible"
              >
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton tooltip={item.label}>
                      {item.icon}
                      <span className="text-xs">{item.label}</span>
                      <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {item.items.map((subItem) => (
                        <SidebarMenuSubItem key={subItem.label}>
                          <SidebarMenuSubButton asChild>
                            <Link href={`/admin${subItem.path}`}>
                              <span
                                className={cn(
                                  "flex min-h-[24px] w-full items-center rounded-lg px-3 py-1.5 text-xs hover:bg-[#FBFBFB] hover:text-primary",
                                  subItem.active && "bg-[#005C5C] text-white"
                                )}
                              >
                                {subItem.label}
                              </span>
                            </Link>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
            );
          } else {
            // Render a simple SidebarMenuItem if there are no sub-items
            return (
              <Fragment key={item.label}>
                {item.segment && (
                  <p className="mx-3 mb-2 mt-6 text-[10px] font-semibold uppercase text-[#F4B7AF]">
                    {item.segment}
                  </p>
                )}
                <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip={item.label}>
                    <Link
                      href={`/admin${item.path}`}
                      className={cn(
                        "flex min-h-[24px] w-full items-center rounded-lg px-3 py-1.5 text-xs hover:bg-[#FBFBFB] hover:text-primary",
                        item.active && "bg-[#005C5C] text-white"
                      )}
                    >
                      {item.icon}
                      <span className="truncate">{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </Fragment>
            );
          }
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}

export default memo(SidebarItem2);

SidebarItem2.Skeleton = function ItemSkeleton() {
  return (
    <div className="flex items-center gap-x-2 py-3 pl-3 pr-4">
      <Skeleton className="mr-1 h-4 w-4 rounded" />
      <Skeleton className="mr-1 h-4 w-4 rounded" />
      <Skeleton className="h-4 flex-1 rounded" />
    </div>
  );
};
