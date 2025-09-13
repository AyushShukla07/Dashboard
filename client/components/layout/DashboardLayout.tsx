import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  SidebarInput,
} from "@/components/ui/sidebar";
import { Bell, BarChart3, Home, ListChecks, Settings, Table2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useMemo, useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

function Brand() {
  return (
    <div className="flex items-center gap-2 px-2 py-1.5">
      <div className="size-7 rounded-md bg-gradient-to-br from-blue-600 to-emerald-500 grid place-items-center text-white font-bold">MC</div>
      <div className="font-semibold">Municipal Admin</div>
    </div>
  );
}

function MenuLink({ to, icon: Icon, label }: { to: string; icon: any; label: string }) {
  const location = useLocation();
  const isActive = useMemo(() => (to === "/" ? location.pathname === "/" : location.pathname.startsWith(to)), [location.pathname, to]);
  return (
    <SidebarMenuItem>
      <NavLink to={to} className="block">
        <SidebarMenuButton isActive={isActive}>
          <Icon className="shrink-0" />
          <span>{label}</span>
        </SidebarMenuButton>
      </NavLink>
    </SidebarMenuItem>
  );
}

export default function DashboardLayout() {
  return (
    <SidebarProvider>
      <Sidebar className="border-r" collapsible="icon">
        <SidebarHeader>
          <Brand />
          <SidebarInput placeholder="Search in menu..." />
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Overview</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <MenuLink to="/" icon={Home} label="Home" />
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarSeparator />
          <SidebarGroup>
            <SidebarGroupLabel>Reports</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <MenuLink to="/wards" icon={Users} label="Reports by Wards" />
                <MenuLink to="/departments" icon={Table2} label="Reports by Department" />
                <MenuLink to="/tracking" icon={ListChecks} label="Tracking System" />
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarSeparator />
          <SidebarGroup>
            <SidebarGroupLabel>Analytics</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <MenuLink to="/analytics" icon={BarChart3} label="Analytics & Statistics" />
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarSeparator />
          <SidebarGroup>
            <SidebarGroupLabel>System</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <MenuLink to="/settings" icon={Settings} label="Settings" />
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <div className="text-xs text-muted-foreground px-2">v1.0</div>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>

      <SidebarInset>
        <TopNav />
        <div className="p-6">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

function TopNav() {
  const [tab, setTab] = useState("wards");
  const notifications = [
    { id: 1, title: "Potholes reported in Ward 8", time: "5m ago" },
    { id: 2, title: "Streetlight outage in Ward 3", time: "18m ago" },
    { id: 3, title: "Water leakage in Ward 14", time: "1h ago" },
    { id: 4, title: "Garbage collection delay - Ward 5", time: "2h ago" },
    { id: 5, title: "Tree pruning request - Ward 11", time: "3h ago" },
  ];
  return (
    <div className="sticky top-0 z-30 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex items-center gap-3 px-4 py-3">
        <SidebarTrigger />
        <div className="font-semibold hidden sm:block">Municipal Corporation</div>
        <div className="mx-auto hidden md:block">
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList className="bg-transparent p-0 gap-1">
              <TabsTrigger value="departments" className="data-[state=active]:bg-secondary">Departments</TabsTrigger>
              <TabsTrigger value="wards" className="data-[state=active]:bg-secondary">Ward Reports</TabsTrigger>
              <TabsTrigger value="analytics" className="data-[state=active]:bg-secondary">Analytics</TabsTrigger>
              <TabsTrigger value="settings" className="data-[state=active]:bg-secondary">Settings</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Select defaultValue="en">
            <SelectTrigger className="w-[110px]"><SelectValue placeholder="Language" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="en">English</SelectItem>
              <SelectItem value="hi">हिंदी</SelectItem>
            </SelectContent>
          </Select>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Notifications">
                <Bell className="size-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-72">
              <DropdownMenuLabel>Recent Issues</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {notifications.map((n) => (
                <DropdownMenuItem key={n.id} className="flex flex-col items-start gap-0.5">
                  <span className="text-sm">{n.title}</span>
                  <span className="text-xs text-muted-foreground">{n.time}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback>AS</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </div>
  );
}
