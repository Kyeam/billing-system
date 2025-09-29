"use client";

import * as React from "react";
import {
  AudioWaveform,
  BookOpen,
  Bot,
  Command,
  Frame,
  GalleryVerticalEnd,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
} from "lucide-react";

import { NavMain } from "@/components/nav-main";
import { NavProjects } from "@/components/nav-projects";
import { NavSingle } from "@/components/nav-single";
import { NavUser } from "@/components/nav-user";
import { TeamSwitcher } from "@/components/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { title } from "process";

// This is sample data.
const data = {
  teams: [
    {
      name: "Acme Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
  dashboard: {
    title: "Dashboard",
    url: "#",
    icon: PieChart,
  },
  navMain: [
    {
      title: "Users",
      url: "#",
      icon: BookOpen,
      items: [
        {
          title: "All Clients",
          url: "/dashboard/users/all",
        },
        {
          title: "Active Clients",
          url: "/dashboard/users/active",
        },
        {
          title: "Vouchers",
          url: "#",
        },
        {
          title: "Import Clients",
          url: "#",
        },
        {
          title: "Leads",
          url: "#",
        },
      ],
    },
    {
      title: "Devices",
      url: "#",
      icon: SquareTerminal,
      isActive: true,
      items: [
        {
          title: "Mikrotik Devices",
          url: "#",
        },
        {
          title: "Equipments",
          url: "#",
        },
      ],
    },
    {
      title: "Network Management",
      url: "#",
      icon: Bot,
      items: [
        {
          title: "Bandwidth",
          url: "#",
        },
        {
          title: "Ip-Pool",
          url: "#",
        },
        {
          title: "Plans",
          url: "#",
        },
      ],
    },

    {
      title: "Finance",
      url: "#",
      icon: Frame,
      items: [
        {
          title: "Payment",
          url: "#",
        },
        {
          title: "Voucher",
          url: "#",
        },
        {
          title: "Expense",
          url: "#",
        },
        {
          title: "Invoices",
          url: "#",
        },
      ],
    },
    {
      title: "Communication",
      url: "#",
      icon: Map,
      items: [
        {
          title: "SMS",
          url: "#",
        },
        {
          title: "Emails",
          url: "#",
        },
      ],
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        {/* Render Dashboard separately */}
        <NavSingle items={[data.dashboard]} label="General" />
        <Separator />
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
