import { useMemo, useState } from "react";
import { Bell, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const departments = [
  "Sanitation",
  "Water Supply",
  "Roads",
  "Electricity",
  "Waste Management",
  "Parks",
  "Housing",
  "Health",
  "Education",
];

const sampleNotifications = [
  { id: 1, text: "Ward 5: Garbage collection delayed", time: "5m ago" },
  { id: 2, text: "Ward 12: Water leakage reported", time: "12m ago" },
  { id: 3, text: "Ward 3: Streetlight outage", time: "27m ago" },
  { id: 4, text: "Ward 18: Pothole complaint", time: "1h ago" },
  { id: 5, text: "Ward 9: Tree pruning request", time: "2h ago" },
  { id: 6, text: "Ward 14: Park maintenance issue", time: "3h ago" },
  { id: 7, text: "Ward 7: Drainage blockage", time: "5h ago" },
  { id: 8, text: "Ward 1: Power fluctuation", time: "8h ago" },
];

const sampleSummaries = [
  { ward: 5, department: "Waste Management", issue: "Garbage collection delay", status: "In Progress" },
  { ward: 12, department: "Water Supply", issue: "Pipeline leakage near sector 4", status: "Acknowledged" },
  { ward: 3, department: "Electricity", issue: "Streetlight not working - Block B", status: "Assigned" },
  { ward: 18, department: "Roads", issue: "Multiple potholes on Main Rd", status: "In Progress" },
  { ward: 9, department: "Parks", issue: "Swings damaged in community park", status: "Resolved" },
  { ward: 14, department: "Parks", issue: "Broken benches", status: "Pending" },
  { ward: 7, department: "Sanitation", issue: "Drainage blockage near market", status: "In Progress" },
  { ward: 1, department: "Electricity", issue: "Voltage fluctuation in apartments", status: "Resolved" },
];

export default function HeaderBar() {
  const [dept, setDept] = useState<string>("");
  const initials = useMemo(() => "AS", []);

  return (
    <div className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        {/* Left: Logo + Brand */}
        <div className="flex items-center gap-3">
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2F176e296d70954e4a8545cb430753dd9e%2F6fc4df1614f94bd69b94f8686346fd1c?format=webp&width=128"
            alt="Sahayak logo"
            className="h-9 w-9 rounded-full object-contain shadow-sm"
          />
          <div className="text-xl font-bold tracking-tight">Sahayak</div>
        </div>

        {/* Right: Controls */}
        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          {/* Departments dropdown with label */}
          <div className="hidden sm:flex items-center gap-2">
            <Label htmlFor="dept-select" className="text-sm">Departments</Label>
            <Select value={dept} onValueChange={setDept}>
              <SelectTrigger id="dept-select" className="w-[180px]">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {departments.map((d) => (
                  <SelectItem key={d} value={d}>{d}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative rounded-full hover:shadow-sm" aria-label="Notifications">
                <Bell className="size-5" />
                <span className="absolute -right-0.5 -top-0.5 grid min-h-4 min-w-4 place-items-center rounded-full bg-rose-600 px-1 text-[10px] font-semibold text-white shadow-sm">
                  {sampleNotifications.length}
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 max-h-80 overflow-y-auto pr-1">
              <DropdownMenuLabel>Recent Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {sampleNotifications.map((n) => (
                <DropdownMenuItem key={n.id} className="flex flex-col items-start gap-0.5 p-2">
                  <span className="text-sm">{n.text}</span>
                  <span className="text-xs text-muted-foreground">{n.time}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Profile */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="gap-2 rounded-full px-2 hover:shadow-sm">
                <Avatar className="size-8">
                  <AvatarImage alt="Profile" />
                  <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
                <User className="hidden sm:block size-4 text-muted-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuItem>Help</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-rose-600 focus:text-rose-700">Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Track Summary modal */}
          <Dialog>
            <DialogTrigger asChild>
              <Button className="rounded-full shadow-sm">Track Summary</Button>
            </DialogTrigger>
            <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
              <DialogHeader>
                <DialogTitle>Track Summary</DialogTitle>
              </DialogHeader>
              <div className="grid gap-3">
                {sampleSummaries.map((s, idx) => (
                  <div key={idx} className="rounded-lg border p-3 shadow-sm transition hover:bg-secondary/30 hover:shadow-md">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                      <div>
                        <span className="text-muted-foreground">Ward:</span> <span className="font-medium">{s.ward}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Department:</span> <span className="font-medium">{s.department}</span>
                      </div>
                      <div className="whitespace-pre-wrap">
                        <span className="text-muted-foreground">Issue:</span> <span className="font-medium">{s.issue}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Status:</span> <span className="font-medium">{s.status}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}
