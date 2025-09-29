"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function UserTabs() {
  const pathname = usePathname();

  return (
    <Tabs
      value={pathname.includes("/users/active") ? "active" : "all"}
      className="w-full"
    >
      <TabsList className="w-fit">
        <TabsTrigger value="all" asChild>
          <Link href="/users/all">All Users</Link>
        </TabsTrigger>
        <TabsTrigger value="active" asChild>
          <Link href="/users/active">Active Users</Link>
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
