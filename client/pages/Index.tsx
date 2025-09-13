import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Download, FileDown } from "lucide-react";
import HeaderBar from "@/components/layout/HeaderBar";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import {
  Line,
  LineChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Pie,
  PieChart,
  Cell,
  Bar,
  BarChart,
} from "recharts";

// Types
type Status = "Pending" | "In Progress" | "Resolved";
type Priority = "Low" | "Medium" | "High";

type Row = {
  wardNo: number;
  leader: string;
  department: string;
  issuesReported: number;
  helpProvided: number;
  issuesResolved: number;
  status: Status;
  priority: Priority;
  stages: { reported: number; acknowledged: number; assigned: number; wip: number; resolved: number };
};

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

const seedRows: Row[] = [
  { wardNo: 1, leader: "Ramesh Gupta", department: "Roads", issuesReported: 15, helpProvided: 10, issuesResolved: 8, status: "In Progress", priority: "High", stages: { reported: 15, acknowledged: 14, assigned: 12, wip: 8, resolved: 8 } },
  { wardNo: 2, leader: "Anjali Sharma", department: "Sanitation", issuesReported: 12, helpProvided: 12, issuesResolved: 12, status: "Resolved", priority: "Medium", stages: { reported: 12, acknowledged: 12, assigned: 12, wip: 12, resolved: 12 } },
  { wardNo: 3, leader: "Suresh Yadav", department: "Electricity", issuesReported: 20, helpProvided: 15, issuesResolved: 10, status: "Pending", priority: "High", stages: { reported: 20, acknowledged: 10, assigned: 8, wip: 5, resolved: 10 } },
  { wardNo: 4, leader: "Neha Verma", department: "Water Supply", issuesReported: 18, helpProvided: 12, issuesResolved: 9, status: "In Progress", priority: "Medium", stages: { reported: 18, acknowledged: 16, assigned: 14, wip: 9, resolved: 9 } },
  { wardNo: 5, leader: "Rajeev Singh", department: "Roads", issuesReported: 10, helpProvided: 8, issuesResolved: 7, status: "In Progress", priority: "Low", stages: { reported: 10, acknowledged: 9, assigned: 8, wip: 7, resolved: 7 } },
  { wardNo: 6, leader: "Meena Kumari", department: "Housing", issuesReported: 22, helpProvided: 20, issuesResolved: 18, status: "Resolved", priority: "High", stages: { reported: 22, acknowledged: 22, assigned: 22, wip: 18, resolved: 18 } },
  { wardNo: 7, leader: "Ajay Chauhan", department: "Waste Management", issuesReported: 16, helpProvided: 11, issuesResolved: 6, status: "Pending", priority: "High", stages: { reported: 16, acknowledged: 12, assigned: 8, wip: 6, resolved: 6 } },
  { wardNo: 8, leader: "Priya Nair", department: "Parks", issuesReported: 9, helpProvided: 7, issuesResolved: 5, status: "In Progress", priority: "Medium", stages: { reported: 9, acknowledged: 9, assigned: 7, wip: 5, resolved: 5 } },
  { wardNo: 9, leader: "Vikas Patel", department: "Electricity", issuesReported: 14, helpProvided: 10, issuesResolved: 9, status: "In Progress", priority: "Medium", stages: { reported: 14, acknowledged: 13, assigned: 12, wip: 9, resolved: 9 } },
  { wardNo: 10, leader: "Sunita Rao", department: "Sanitation", issuesReported: 11, helpProvided: 9, issuesResolved: 7, status: "In Progress", priority: "Low", stages: { reported: 11, acknowledged: 10, assigned: 9, wip: 7, resolved: 7 } },
  { wardNo: 11, leader: "Karan Mehta", department: "Water Supply", issuesReported: 19, helpProvided: 15, issuesResolved: 12, status: "In Progress", priority: "High", stages: { reported: 19, acknowledged: 17, assigned: 15, wip: 12, resolved: 12 } },
  { wardNo: 12, leader: "Sneha Kapoor", department: "Housing", issuesReported: 8, helpProvided: 6, issuesResolved: 6, status: "Resolved", priority: "Low", stages: { reported: 8, acknowledged: 8, assigned: 8, wip: 6, resolved: 6 } },
  { wardNo: 13, leader: "Rohit Das", department: "Roads", issuesReported: 21, helpProvided: 17, issuesResolved: 13, status: "In Progress", priority: "High", stages: { reported: 21, acknowledged: 19, assigned: 16, wip: 13, resolved: 13 } },
  { wardNo: 14, leader: "Aisha Khan", department: "Parks", issuesReported: 7, helpProvided: 6, issuesResolved: 4, status: "In Progress", priority: "Low", stages: { reported: 7, acknowledged: 7, assigned: 6, wip: 4, resolved: 4 } },
  { wardNo: 15, leader: "Nitin Joshi", department: "Waste Management", issuesReported: 13, helpProvided: 9, issuesResolved: 8, status: "In Progress", priority: "Medium", stages: { reported: 13, acknowledged: 12, assigned: 10, wip: 8, resolved: 8 } },
  { wardNo: 16, leader: "Divya Iyer", department: "Health", issuesReported: 6, helpProvided: 5, issuesResolved: 5, status: "Resolved", priority: "Low", stages: { reported: 6, acknowledged: 6, assigned: 6, wip: 5, resolved: 5 } },
  { wardNo: 17, leader: "Manish Tiwari", department: "Electricity", issuesReported: 17, helpProvided: 12, issuesResolved: 9, status: "Pending", priority: "High", stages: { reported: 17, acknowledged: 10, assigned: 9, wip: 6, resolved: 9 } },
  { wardNo: 18, leader: "Pooja Sahu", department: "Education", issuesReported: 5, helpProvided: 4, issuesResolved: 3, status: "In Progress", priority: "Low", stages: { reported: 5, acknowledged: 5, assigned: 4, wip: 3, resolved: 3 } },
  { wardNo: 19, leader: "Aman Arora", department: "Water Supply", issuesReported: 24, helpProvided: 18, issuesResolved: 16, status: "In Progress", priority: "High", stages: { reported: 24, acknowledged: 22, assigned: 20, wip: 16, resolved: 16 } },
  { wardNo: 20, leader: "Kavita Bhatt", department: "Sanitation", issuesReported: 9, helpProvided: 9, issuesResolved: 8, status: "Resolved", priority: "Medium", stages: { reported: 9, acknowledged: 9, assigned: 9, wip: 8, resolved: 8 } },
];

function statusColor(status: Status) {
  if (status === "Resolved") return "bg-emerald-500/15 text-emerald-700 border-emerald-600/20";
  if (status === "In Progress") return "bg-amber-500/15 text-amber-700 border-amber-600/20";
  return "bg-rose-500/15 text-rose-700 border-rose-600/20";
}

function pct(n: number, d: number) {
  return d === 0 ? 0 : Math.round((n / d) * 100);
}

export default function Index() {
  const [search, setSearch] = useState("");
  const [ward, setWard] = useState<string>("All");
  const [dept, setDept] = useState<string>("All");
  const [stat, setStat] = useState<string>("All");
  const [prio, setPrio] = useState<string>("All");

  const rows = seedRows;

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      const okSearch = `${r.wardNo} ${r.leader} ${r.department}`
        .toLowerCase()
        .includes(search.toLowerCase());
      const okWard = ward === "All" || String(r.wardNo) === ward;
      const okDept = dept === "All" || r.department === dept;
      const okStat = stat === "All" || r.status === stat;
      const okPrio = prio === "All" || r.priority === prio;
      return okSearch && okWard && okDept && okStat && okPrio;
    });
  }, [rows, search, ward, dept, stat, prio]);

  const kpis = useMemo(() => {
    const total = rows.reduce((a, b) => a + b.issuesReported, 0);
    const inProg = rows.filter((r) => r.status === "In Progress").reduce((a, b) => a + (b.issuesReported - b.issuesResolved), 0);
    const resolved = rows.reduce((a, b) => a + b.issuesResolved, 0);
    const avgTime = 5.6; // illustrative demo value in days
    return { total, inProg, resolved, avgTime };
  }, [rows]);

  const statusDist = useMemo(() => {
    return [
      { name: "Reported", value: rows.reduce((a, b) => a + b.issuesReported, 0), fill: "var(--color-reported)" },
      { name: "In Progress", value: rows.reduce((a, b) => a + Math.max(b.issuesReported - b.issuesResolved, 0), 0), fill: "var(--color-inprogress)" },
      { name: "Resolved", value: rows.reduce((a, b) => a + b.issuesResolved, 0), fill: "var(--color-resolved)" },
    ];
  }, [rows]);

  const deptBars = useMemo(() => {
    const map: Record<string, number> = {};
    rows.forEach((r) => (map[r.department] = (map[r.department] || 0) + r.issuesReported));
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [rows]);

  const timeSeries = useMemo(() => {
    // Simple faux monthly trend based on ward number for demo visualization
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return months.map((m, idx) => {
      const reported = rows.reduce((a, r) => a + ((r.wardNo + idx) % 5), 0) + 10;
      const resolved = rows.reduce((a, r) => a + ((r.wardNo + idx) % 4), 0) + 6;
      return { month: m, reported, resolved };
    });
  }, [rows]);

  function exportCSV() {
    const header = ["Ward No", "Ward Leader Name", "Department", "Issues Reported", "Help Provided", "Issues Resolved", "Status", "Priority"].join(",");
    const lines = filtered
      .map((r) => [r.wardNo, r.leader, r.department, r.issuesReported, r.helpProvided, r.issuesResolved, r.status, r.priority].join(","))
      .join("\n");
    const csv = `${header}\n${lines}`;
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "municipal-reports.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  function exportPDF() {
    const w = window.open("", "printWindow");
    if (!w) return;
    const tableHtml = document.getElementById("reports-table")?.outerHTML || "";
    w.document.write(`<!doctype html><html><head><title>Reports</title></head><body><h2>Municipal Reports</h2>${tableHtml}</body></html>`);
    w.document.close();
    w.focus();
    w.print();
  }

  return (
    <>
      <HeaderBar />
      <main className="mx-auto max-w-7xl px-4 py-6 space-y-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-center">Municipal Corporation Centralized Admin Dashboard</h1>
        <p className="text-muted-foreground text-center">Consolidated ward reports, department performance, tracking and analytics.</p>
      </header>

      {/* KPI Cards */}
      <section className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="transition-all hover:shadow-md hover:bg-secondary/30 hover:scale-[1.01]">
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-center">Total Issues Reported</CardTitle></CardHeader>
          <CardContent className="text-3xl font-bold text-center">{kpis.total.toLocaleString()}</CardContent>
        </Card>
        <Card className="transition-all hover:shadow-md hover:bg-secondary/30 hover:scale-[1.01]">
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-center">Total Issues In Progress</CardTitle></CardHeader>
          <CardContent className="text-3xl font-bold text-center">{kpis.inProg.toLocaleString()}</CardContent>
        </Card>
        <Card className="transition-all hover:shadow-md hover:bg-secondary/30 hover:scale-[1.01]">
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-center">Total Issues Resolved</CardTitle></CardHeader>
          <CardContent className="text-3xl font-bold text-center">{kpis.resolved.toLocaleString()}</CardContent>
        </Card>
        <Card className="transition-all hover:shadow-md hover:bg-secondary/30 hover:scale-[1.01]">
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-center">Average Resolution Time</CardTitle></CardHeader>
          <CardContent className="text-3xl font-bold text-center">{kpis.avgTime} days</CardContent>
        </Card>
      </section>

      {/* Filters & Actions */}
      <section className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 w-full">
          <Input placeholder="Search: potholes, streetlight..." value={search} onChange={(e) => setSearch(e.target.value)} />
          <Select onValueChange={setWard} value={ward}>
            <SelectTrigger><SelectValue placeholder="Ward" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Wards</SelectItem>
              {rows.map((r) => (
                <SelectItem key={r.wardNo} value={String(r.wardNo)}>
                  Ward {r.wardNo}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select onValueChange={setDept} value={dept}>
            <SelectTrigger><SelectValue placeholder="Department" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Departments</SelectItem>
              {departments.map((d) => (
                <SelectItem key={d} value={d}>{d}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select onValueChange={setStat} value={stat}>
            <SelectTrigger><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Status</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="In Progress">In Progress</SelectItem>
              <SelectItem value="Resolved">Resolved</SelectItem>
            </SelectContent>
          </Select>
          <Select onValueChange={setPrio} value={prio}>
            <SelectTrigger><SelectValue placeholder="Priority" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Priority</SelectItem>
              <SelectItem value="Low">Low</SelectItem>
              <SelectItem value="Medium">Medium</SelectItem>
              <SelectItem value="High">High</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={exportCSV}><Download className="mr-2 h-4 w-4" />Export CSV</Button>
          <Button onClick={exportPDF}><FileDown className="mr-2 h-4 w-4" />Export PDF</Button>
        </div>
      </section>

      {/* Centralized Report Section */}
      <section>
        <div className="text-center mb-4">
          <h2 className="text-2xl md:text-3xl font-bold">Ward-Wise Report & Tracking Summary</h2>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">All Ward Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table id="reports-table">
                <TableHeader>
                  <TableRow>
                    <TableHead>Ward No</TableHead>
                    <TableHead>Ward Leader Name</TableHead>
                    <TableHead>Department(Recent)</TableHead>
                    <TableHead>Issues Reported</TableHead>
                    <TableHead>Help Provided</TableHead>
                    <TableHead>Issues Resolved</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Track Summary</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((r) => (
                    <TableRow key={r.wardNo} title={`${r.leader} • ${r.department}`}>
                      <TableCell className="font-medium">{r.wardNo}</TableCell>
                      <TableCell>{r.leader}</TableCell>
                      <TableCell>{r.department}</TableCell>
                      <TableCell>{r.issuesReported}</TableCell>
                      <TableCell>{r.helpProvided}</TableCell>
                      <TableCell>{r.issuesResolved}</TableCell>
                      <TableCell>
                        <Badge className={statusColor(r.status)} variant="outline">{r.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="sm">Track Summary</Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-2xl w-[92vw] max-h-[85vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>Ward {r.wardNo} – {r.leader}</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-5 py-2">
                              <Steps stages={r.stages} total={r.issuesReported} />
                              <div className="grid grid-cols-1 gap-4">
                                <Card>
                                  <CardHeader className="pb-2"><CardTitle className="text-sm">Ward Status Distribution</CardTitle></CardHeader>
                                  <CardContent>
                                    <WardStatusPie row={r} />
                                  </CardContent>
                                </Card>
                                <Card>
                                  <CardHeader className="pb-2"><CardTitle className="text-sm">Issues by Category</CardTitle></CardHeader>
                                  <CardContent>
                                    <WardCategoryBars row={r} />
                                  </CardContent>
                                </Card>
                                <Card>
                                  <CardHeader className="pb-2"><CardTitle className="text-sm">Trend Over Time</CardTitle></CardHeader>
                                  <CardContent>
                                    <WardTrend row={r} />
                                  </CardContent>
                                </Card>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Department-wise Reports */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-center">Department Performance</h2>
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {departments.map((d) => {
            const depRows = rows.filter((r) => r.department === d);
            const reported = depRows.reduce((a, b) => a + b.issuesReported, 0);
            const inProg = depRows.reduce((a, b) => a + Math.max(b.issuesReported - b.issuesResolved, 0), 0);
            const resolved = depRows.reduce((a, b) => a + b.issuesResolved, 0);
            const performance = pct(resolved, reported);
            return (
              <Card key={d} className="border-muted/60 transition-all hover:shadow-lg hover:scale-[1.01]">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">{d}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between text-sm"><span>Reported</span><span className="font-medium">{reported}</span></div>
                  <div className="flex items-center justify-between text-sm"><span>In Progress</span><span className="font-medium">{inProg}</span></div>
                  <div className="flex items-center justify-between text-sm"><span>Resolved</span><span className="font-medium">{resolved}</span></div>
                  <div>
                    <div className="mb-1 flex items-center justify-between text-sm"><span>Performance</span><span className="font-medium">{performance}%</span></div>
                    <Progress value={performance} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Tracking System Summary */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-center">Report Tracking Summary</h2>
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
          {rows.map((r) => (
            <Card key={`track-${r.wardNo}`} className="transition-all hover:shadow-md hover:bg-secondary/30 hover:scale-[1.01]">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Ward {r.wardNo} – {r.leader}</CardTitle>
              </CardHeader>
              <CardContent>
                <StageProgress stages={r.stages} total={r.issuesReported} />
                <div className="mt-2 text-xs text-muted-foreground">Reported ✅ / Acknowledged 🟡 / Assigned 🔵 / WIP 🟠 / Resolved ✅</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Statistics & Analytics */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-center">Statistics & Analytics</h2>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <Card className="xl:col-span-1">
            <CardHeader className="pb-2"><CardTitle className="text-base">Issues Distribution</CardTitle></CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  reported: { label: "Reported", color: "hsl(var(--primary))" },
                  inprogress: { label: "In Progress", color: "hsl(38 92% 50%)" },
                  resolved: { label: "Resolved", color: "hsl(160 84% 39%)" },
                }}
              >
                <PieChart>
                  <Pie data={statusDist} dataKey="value" nameKey="name" label>
                    {statusDist.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 ? "hsl(var(--primary))" : index === 1 ? "hsl(38 92% 50%)" : "hsl(160 84% 39%)"} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <ChartLegend content={<ChartLegendContent />} />
                </PieChart>
              </ChartContainer>
            </CardContent>
          </Card>
          <Card className="xl:col-span-1">
            <CardHeader className="pb-2"><CardTitle className="text-base">Issues per Department</CardTitle></CardHeader>
            <CardContent>
              <ChartContainer config={{ value: { label: "Reported", color: "hsl(var(--primary))" } }}>
                <BarChart data={deptBars}>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} interval={0} angle={-20} height={60} />
                  <YAxis allowDecimals={false} />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
          <Card className="xl:col-span-1">
            <CardHeader className="pb-2"><CardTitle className="text-base">Trend Over Time</CardTitle></CardHeader>
            <CardContent>
              <ChartContainer config={{ reported: { label: "Reported", color: "hsl(var(--primary))" }, resolved: { label: "Resolved", color: "hsl(160 84% 39%)" } }}>
                <LineChart data={timeSeries}>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis allowDecimals={false} />
                  <Line type="monotone" dataKey="reported" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="resolved" stroke="hsl(160 84% 39%)" strokeWidth={2} dot={false} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <ChartLegend content={<ChartLegendContent />} />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
    </>
  );
}

function StageProgress({ stages, total }: { stages: Row["stages"]; total: number }) {
  const parts = [
    { key: "reported", color: "hsl(var(--primary))", value: stages.reported },
    { key: "acknowledged", color: "hsl(50 94% 50%)", value: stages.acknowledged },
    { key: "assigned", color: "hsl(221 83% 53%)", value: stages.assigned },
    { key: "wip", color: "hsl(32 95% 55%)", value: stages.wip },
    { key: "resolved", color: "hsl(160 84% 39%)", value: stages.resolved },
  ];
  const sum = parts.reduce((a, b) => a + b.value, 0) || 1;
  return (
    <div className="w-full">
      <div className="flex h-3 w-full overflow-hidden rounded-full border border-border">
        {parts.map((p) => (
          <div key={p.key} className="h-full" style={{ width: `${(p.value / sum) * 100}%`, background: p.color }} />
        ))}
      </div>
      <div className="mt-2 grid grid-cols-5 gap-2 text-xs text-muted-foreground">
        {parts.map((p) => (
          <div key={p.key} className="flex items-center gap-1"><span className="inline-block h-2 w-2 rounded-sm" style={{ background: p.color }}></span>{p.key}</div>
        ))}
      </div>
    </div>
  );
}

function Steps({ stages, total }: { stages: Row["stages"]; total: number }) {
  const steps = [
    { key: "Reported", value: stages.reported },
    { key: "Acknowledged", value: stages.acknowledged },
    { key: "Assigned", value: stages.assigned },
    { key: "In Progress", value: stages.wip },
    { key: "Resolved", value: stages.resolved },
  ];
  const currentIndex = steps.reduce((idx, s, i) => (s.value > 0 ? i : idx), 0);
  return (
    <div className="flex items-center justify-between gap-2">
      {steps.map((s, i) => (
        <div key={s.key} className="flex-1 flex items-center">
          <div className={`flex items-center gap-2 ${i !== steps.length - 1 ? "w-full" : ""}`}>
            <div className={`grid place-items-center size-7 rounded-full border text-xs font-medium ${i <= currentIndex ? "bg-primary text-primary-foreground border-primary" : "bg-muted text-foreground/70"}`}>{i < currentIndex ? "✓" : i + 1}</div>
            <div className="text-xs whitespace-nowrap">{s.key}</div>
          </div>
          {i !== steps.length - 1 && (
            <div className={`h-0.5 flex-1 mx-2 rounded ${i < currentIndex ? "bg-primary" : "bg-muted"}`} />
          )}
        </div>
      ))}
    </div>
  );
}

function WardStatusPie({ row }: { row: Row }) {
  const data = [
    { name: "Reported", value: row.issuesReported },
    { name: "In Progress", value: Math.max(row.issuesReported - row.issuesResolved, 0) },
    { name: "Resolved", value: row.issuesResolved },
  ];
  return (
    <ChartContainer config={{ reported: { label: "Reported", color: "hsl(var(--primary))" }, inprogress: { label: "In Progress", color: "hsl(38 92% 50%)" }, resolved: { label: "Resolved", color: "hsl(160 84% 39%)" } }}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" label>
          {data.map((entry, index) => (
            <Cell key={`c-${index}`} fill={index === 0 ? "hsl(var(--primary))" : index === 1 ? "hsl(38 92% 50%)" : "hsl(160 84% 39%)"} />
          ))}
        </Pie>
        <ChartTooltip content={<ChartTooltipContent />} />
      </PieChart>
    </ChartContainer>
  );
}

function WardCategoryBars({ row }: { row: Row }) {
  const cats = ["Potholes", "Streetlight", "Water Leakage", "Garbage", "Parks"];
  const base = row.issuesReported || 1;
  const data = cats.map((c, i) => ({ name: c, value: Math.max(0, Math.floor(((row.wardNo + i * 3) % (base / 2 + 3)) + base / 10)) }));
  return (
    <ChartContainer config={{ value: { label: "Issues", color: "hsl(var(--primary))" } }}>
      <BarChart data={data}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="name" interval={0} angle={-20} height={60} />
        <YAxis allowDecimals={false} />
        <Bar dataKey="value" radius={[6, 6, 0, 0]} />
        <ChartTooltip content={<ChartTooltipContent />} />
      </BarChart>
    </ChartContainer>
  );
}

function WardTrend({ row }: { row: Row }) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const data = months.map((m, idx) => {
    const reported = ((row.wardNo * (idx + 3)) % 7) + Math.floor(row.issuesReported / 3);
    const resolved = Math.min(reported, ((row.wardNo * (idx + 2)) % 6) + Math.floor(row.issuesResolved / 3));
    return { month: m, reported, resolved };
  });
  return (
    <ChartContainer config={{ reported: { label: "Reported", color: "hsl(var(--primary))" }, resolved: { label: "Resolved", color: "hsl(160 84% 39%)" } }}>
      <LineChart data={data}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis allowDecimals={false} />
        <Line type="monotone" dataKey="reported" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="resolved" stroke="hsl(160 84% 39%)" strokeWidth={2} dot={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
      </LineChart>
    </ChartContainer>
  );
}
