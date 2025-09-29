"use client";

import { AppSidebar } from "@/components/app-sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  BarChartIcon,
  CalendarIcon,
  PlusIcon,
  ServerIcon,
  TicketIcon,
  UsersIcon,
  HelpCircle,
  Check,
  DollarSign,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const paymentData = {
    today: [
      { date: "9 AM", amount: 200 },
      { date: "12 PM", amount: 450 },
      { date: "3 PM", amount: 300 },
      { date: "6 PM", amount: 600 },
    ],
    lastWeek: [
      { date: "Mon", amount: 500 },
      { date: "Tue", amount: 700 },
      { date: "Wed", amount: 650 },
      { date: "Thu", amount: 800 },
      { date: "Fri", amount: 400 },
      { date: "Sat", amount: 750 },
      { date: "Sun", amount: 500 },
    ],
    thisWeek: [
      { date: "Mon", amount: 600 },
      { date: "Tue", amount: 900 },
      { date: "Wed", amount: 700 },
      { date: "Thu", amount: 850 },
      { date: "Fri", amount: 500 },
      { date: "Sat", amount: 950 },
      { date: "Sun", amount: 700 },
    ],
    lastMonth: [
      { date: "Week 1", amount: 3000 },
      { date: "Week 2", amount: 4200 },
      { date: "Week 3", amount: 3800 },
      { date: "Week 4", amount: 4500 },
    ],
    thisMonth: [
      { date: "Week 1", amount: 3500 },
      { date: "Week 2", amount: 4800 },
      { date: "Week 3", amount: 4000 },
      { date: "Week 4", amount: 5200 },
    ],
    lastYear: [
      { date: "Q1", amount: 12000 },
      { date: "Q2", amount: 15000 },
      { date: "Q3", amount: 14000 },
      { date: "Q4", amount: 16000 },
    ],
    thisYear: [
      { date: "Q1", amount: 13000 },
      { date: "Q2", amount: 15500 },
      { date: "Q3", amount: 15000 },
      { date: "Q4", amount: 17000 },
    ],
  };

  const [incomeFilter, setIncomeFilter] = useState<"day" | "month" | "year">(
    "month"
  );

  const incomeValues: Record<"day" | "month" | "year", number> = {
    day: 250,
    month: 12450,
    year: 148230,
  };

  const titles: Record<"day" | "month" | "year", string> = {
    day: "Income Today",
    month: "Income This Month",
    year: "Income This Year",
  };

  const [clientFilter, setClientFilter] = useState<"all" | "hotspot" | "pppoe">(
    "all"
  );

  const clientCounts = {
    all: 1892,
    hotspot: 1234,
    pppoe: 658,
  };

  const title: Record<typeof clientFilter, string> = {
    all: "Total Clients",
    hotspot: "Total Hotspot Clients",
    pppoe: "Total PPPoE Clients",
  };

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch("/api/user", {
          credentials: "include",
        });

        if (res.ok) {
          const data = await res.json();
          setUser(data.message); // Frappe returns username in data.message
        } else {
          router.push("/login");
        }
      } catch (error) {
        console.error("Auth check failed:", error);
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbSeparator className="hidden md:block" />
                <BreadcrumbItem>
                  <BreadcrumbPage>Dashboard</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
            <h1 className="text-2xl font-bold mb-2">Welcome back, {user}!</h1>
            <p className="opacity-90">
              Here's what's happening with your billing system today.
            </p>
          </div>

          <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
            <div className="grid auto-rows-min gap-4 md:grid-cols-3">
              <div className="bg-card border rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-1">
                      <p className="text-sm font-medium text-muted-foreground">
                        {titles[incomeFilter]}
                      </p>

                      {/* Dropdown Trigger with "?" icon */}
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button className="text-muted-foreground hover:text-foreground">
                            <HelpCircle className="h-4 w-4" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          {(["day", "month", "year"] as const).map((option) => (
                            <DropdownMenuItem
                              key={option}
                              onClick={() => setIncomeFilter(option)}
                              className="flex items-center justify-between"
                            >
                              {option === "day" && "This Day"}
                              {option === "month" && "This Month"}
                              {option === "year" && "This Year"}
                              {incomeFilter === option && (
                                <Check className="h-4 w-4 text-blue-500" />
                              )}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <p className="text-2xl font-bold">
                      ${incomeValues[incomeFilter]}
                    </p>
                  </div>

                  <div className="bg-green-100 text-green-600 p-2 rounded-lg">
                    <DollarSign className="h-4 w-4" />
                  </div>
                </div>
              </div>

              <div className="bg-card border rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      SMS Balance
                    </p>
                    <p className="text-2xl font-bold">567</p>
                  </div>
                  <div className="bg-orange-100 text-orange-600 p-2 rounded-lg">
                    <TicketIcon className="h-4 w-4" />
                  </div>
                </div>
              </div>

              <div className="bg-card border rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-1">
                      <p className="text-sm font-medium text-muted-foreground">
                        {title[clientFilter]}
                      </p>

                      {/* Dropdown Trigger with "?" icon */}
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button className="text-muted-foreground hover:text-foreground">
                            <HelpCircle className="h-4 w-4" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          {(["all", "hotspot", "pppoe"] as const).map(
                            (option) => (
                              <DropdownMenuItem
                                key={option}
                                onClick={() => setClientFilter(option)}
                                className="flex items-center justify-between"
                              >
                                {option === "all" && "All Users"}
                                {option === "hotspot" && "Hotspot"}
                                {option === "pppoe" && "PPPoE"}
                                {clientFilter === option && (
                                  <Check className="h-4 w-4 text-blue-500" />
                                )}
                              </DropdownMenuItem>
                            )
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <p className="text-2xl font-bold">
                      {clientCounts[clientFilter]}
                    </p>
                  </div>

                  <div className="bg-purple-100 text-purple-600 p-2 rounded-lg">
                    <UsersIcon className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Payments Chart with Tabs */}
          <div className="bg-card border rounded-xl p-6 mt-4">
            <h3 className="font-semibold text-lg mb-4">Payments</h3>

            <Tabs defaultValue="thisMonth" className="w-full">
              <TabsList className="grid grid-cols-4 md:grid-cols-7 gap-2 mb-4">
                <TabsTrigger value="today">Today</TabsTrigger>
                <TabsTrigger value="lastWeek">Last Week</TabsTrigger>
                <TabsTrigger value="thisWeek">This Week</TabsTrigger>
                <TabsTrigger value="lastMonth">Last Month</TabsTrigger>
                <TabsTrigger value="thisMonth">This Month</TabsTrigger>
                <TabsTrigger value="lastYear">Last Year</TabsTrigger>
                <TabsTrigger value="thisYear">This Year</TabsTrigger>
              </TabsList>

              {Object.entries(paymentData).map(([key, data]) => (
                <TabsContent key={key} value={key}>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={data}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        className="stroke-muted"
                      />
                      <XAxis
                        dataKey="date"
                        stroke="currentColor"
                        fontSize={12}
                      />
                      <YAxis stroke="currentColor" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          borderRadius: "0.5rem",
                        }}
                        labelStyle={{ color: "hsl(var(--foreground))" }}
                      />
                      <Line
                        type="monotone"
                        dataKey="amount"
                        stroke="hsl(var(--primary))"
                        strokeWidth={2}
                        dot={{ r: 4, fill: "hsl(var(--primary))" }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </TabsContent>
              ))}
            </Tabs>
          </div>

          {/* Main Content Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="bg-card border rounded-xl p-6 md:col-span-2 lg:col-span-2">
              <h3 className="font-semibold text-lg mb-4">Recent Activity</h3>
              <div className="space-y-4">
                <ActivityItem
                  time="2 min ago"
                  action="New PPPoe client registered"
                  user="John Doe"
                />
                <ActivityItem
                  time="15 min ago"
                  action="Voucher generated"
                  user="Sarah Smith"
                />
                <ActivityItem
                  time="1 hour ago"
                  action="Payment received"
                  user="Mike Johnson"
                />
                <ActivityItem
                  time="2 hours ago"
                  action="Static IP activated"
                  user="Emily Brown"
                />
              </div>
            </div>

            <div className="bg-card border rounded-xl p-6">
              <h3 className="font-semibold text-lg mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <PlusIcon className="h-4 w-4 mr-2" />
                  New PPPoe Client
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <TicketIcon className="h-4 w-4 mr-2" />
                  Generate Voucher
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <BarChartIcon className="h-4 w-4 mr-2" />
                  View Reports
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <ServerIcon className="h-4 w-4 mr-2" />
                  Static IP Management
                </Button>
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

// Activity Item Component
function ActivityItem({
  time,
  action,
  user,
}: {
  time: string;
  action: string;
  user: string;
}) {
  return (
    <div className="flex items-start space-x-3">
      <div className="bg-muted rounded-full p-1 mt-1">
        <div className="h-2 w-2 bg-primary rounded-full" />
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium">{action}</p>
        <p className="text-xs text-muted-foreground">
          by {user} • {time}
        </p>
      </div>
    </div>
  );
}
