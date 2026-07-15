import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import {
  LayoutDashboard, Car, Inbox, MessageSquare, LogOut, Sun, Moon, TrendingUp,
  Users, Eye, Plus, Pencil, Trash2, Check, X, Star, ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { api, formatPrice, formatKm } from "@/lib/api";
import { useTheme } from "@/lib/store";
import { BRANDS } from "@/lib/mock-data";
import type { Inquiry, SellRequest, Vehicle } from "@/lib/types";
import { toast } from "sonner";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin Portal — Sunshine Cars" }, { name: "robots", content: "noindex" }] }),
  component: AdminPage,
});

type Tab = "dashboard" | "vehicles" | "sell" | "inquiries";

function AdminPage() {
  const [tab, setTab] = useState<Tab>("dashboard");
  const { theme, toggle } = useTheme();

  const nav: { key: Tab; label: string; icon: React.ElementType }[] = [
    { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { key: "vehicles", label: "Vehicles", icon: Car },
    { key: "sell", label: "Sell Requests", icon: Inbox },
    { key: "inquiries", label: "Inquiries", icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen flex bg-muted/30">
      <aside className="hidden md:flex flex-col w-64 bg-charcoal text-white p-4">
        <Link to="/" className="flex items-center gap-2 mb-8 px-2">
          <div className="h-9 w-9 rounded-full gold-gradient grid place-items-center text-charcoal font-bold">S</div>
          <div>
            <div className="font-display font-bold text-white">Sunshine</div>
            <div className="text-[10px] uppercase tracking-widest text-gold">Admin</div>
          </div>
        </Link>
        <nav className="flex-1 space-y-1">
          {nav.map((n) => (
            <button key={n.key} onClick={() => setTab(n.key)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition
              ${tab === n.key ? "gold-gradient text-charcoal shadow-gold" : "text-white/70 hover:text-white hover:bg-white/5"}`}>
              <n.icon className="h-4 w-4" /> {n.label}
            </button>
          ))}
        </nav>
        <div className="border-t border-white/10 pt-4 space-y-2">
          <button onClick={toggle} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/70 hover:bg-white/5">
            {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />} Theme
          </button>
          <Link to="/" className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/70 hover:bg-white/5">
            <LogOut className="h-4 w-4" /> Exit
          </Link>
        </div>
      </aside>

      <main className="flex-1 min-w-0">
        <div className="md:hidden border-b bg-background p-3 flex gap-2 overflow-x-auto">
          {nav.map((n) => (
            <button key={n.key} onClick={() => setTab(n.key)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap
              ${tab === n.key ? "gold-gradient text-charcoal" : "bg-muted"}`}>
              <n.icon className="h-4 w-4" /> {n.label}
            </button>
          ))}
        </div>

        <div className="p-6 md:p-10">
          {tab === "dashboard" && <Dashboard />}
          {tab === "vehicles" && <VehiclesAdmin />}
          {tab === "sell" && <SellAdmin />}
          {tab === "inquiries" && <InquiriesAdmin />}
        </div>
      </main>
    </div>
  );
}

function Dashboard() {
  const { data: vehicles = [] } = useQuery({ queryKey: ["vehicles"], queryFn: api.listVehicles });
  const { data: inquiries = [] } = useQuery({ queryKey: ["inquiries"], queryFn: api.listInquiries });
  const { data: sellRequests = [] } = useQuery({ queryKey: ["sell-requests"], queryFn: api.listSellRequests });

  const stats = useMemo(() => ({
    total: vehicles.length,
    available: vehicles.filter((v) => v.status === "available").length,
    sold: vehicles.filter((v) => v.status === "sold").length,
    reserved: vehicles.filter((v) => v.status === "reserved").length,
    testDrives: inquiries.filter((i) => i.type === "Test Drive").length,
    todayLeads: inquiries.filter((i) => new Date(i.createdAt).toDateString() === new Date().toDateString()).length,
    monthLeads: inquiries.filter((i) => new Date(i.createdAt).getMonth() === new Date().getMonth()).length,
    pendingSell: sellRequests.filter((s) => s.status === "Pending").length,
  }), [vehicles, inquiries, sellRequests]);

  const topViewed = [...vehicles].sort((a, b) => b.views - a.views).slice(0, 5);
  const topInquired = [...vehicles].sort((a, b) => b.inquiries - a.inquiries).slice(0, 5);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Live overview of your dealership</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Cars" value={stats.total} icon={Car} />
        <StatCard label="Available" value={stats.available} icon={ShieldCheck} accent="success" />
        <StatCard label="Sold" value={stats.sold} icon={Check} accent="muted" />
        <StatCard label="Reserved" value={stats.reserved} icon={Star} accent="muted" />
        <StatCard label="Customer Inquiries" value={inquiries.length} icon={MessageSquare} />
        <StatCard label="Sell Requests" value={sellRequests.length} icon={Inbox} accent={stats.pendingSell > 0 ? "gold" : "muted"} sub={`${stats.pendingSell} pending`} />
        <StatCard label="Test Drives" value={stats.testDrives} icon={TrendingUp} />
        <StatCard label="Today / Month" value={`${stats.todayLeads} / ${stats.monthLeads}`} icon={Users} sub="Leads" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-6 border-border/70">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Analytics</div>
              <div className="font-display text-lg font-bold">Most Viewed Cars</div>
            </div>
            <Eye className="h-5 w-5 text-gold" />
          </div>
          <div className="space-y-3">
            {topViewed.map((v) => (
              <div key={v.id} className="flex items-center gap-3 text-sm">
                <img src={v.images[0]} className="h-10 w-14 rounded object-cover" alt="" />
                <div className="min-w-0 flex-1">
                  <div className="font-medium truncate">{v.brand} {v.model}</div>
                  <div className="text-xs text-muted-foreground">{formatPrice(v.price)}</div>
                </div>
                <Badge variant="secondary">{v.views} views</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 border-border/70">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Analytics</div>
              <div className="font-display text-lg font-bold">Most Inquired Cars</div>
            </div>
            <MessageSquare className="h-5 w-5 text-gold" />
          </div>
          <div className="space-y-3">
            {topInquired.map((v) => (
              <div key={v.id} className="flex items-center gap-3 text-sm">
                <img src={v.images[0]} className="h-10 w-14 rounded object-cover" alt="" />
                <div className="min-w-0 flex-1">
                  <div className="font-medium truncate">{v.brand} {v.model}</div>
                  <div className="text-xs text-muted-foreground">{formatPrice(v.price)}</div>
                </div>
                <Badge className="gold-gradient text-charcoal border-0">{v.inquiries} leads</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon: Icon, sub, accent = "primary" }: { label: string; value: string | number; icon: React.ElementType; sub?: string; accent?: "primary" | "gold" | "success" | "muted" }) {
  const accentCls =
    accent === "gold" ? "gold-gradient text-charcoal" :
    accent === "success" ? "bg-success text-success-foreground" :
    accent === "muted" ? "bg-muted text-foreground" :
    "bg-primary text-primary-foreground";
  return (
    <Card className="p-5 border-border/70">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
          <div className="font-display text-2xl font-bold mt-1">{value}</div>
          {sub && <div className="text-xs text-muted-foreground mt-0.5">{sub}</div>}
        </div>
        <div className={`h-9 w-9 rounded-lg grid place-items-center ${accentCls}`}>
          <Icon className="h-4 w-4" />
        </div>
      </div>
    </Card>
  );
}

function VehiclesAdmin() {
  const qc = useQueryClient();
  const { data: vehicles = [] } = useQuery({ queryKey: ["vehicles"], queryFn: api.listVehicles });
  const [editing, setEditing] = useState<Vehicle | null>(null);
  const [creating, setCreating] = useState(false);

  const refresh = () => qc.invalidateQueries({ queryKey: ["vehicles"] });

  const del = async (id: string) => {
    if (!confirm("Delete this vehicle?")) return;
    await api.deleteVehicle(id);
    refresh();
    toast.success("Vehicle deleted");
  };
  const patch = async (id: string, p: Partial<Vehicle>) => {
    await api.updateVehicle(id, p);
    refresh();
    toast.success("Updated");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold">Vehicles</h1>
          <p className="text-muted-foreground">{vehicles.length} in inventory</p>
        </div>
        <Button className="gold-gradient text-charcoal font-semibold" onClick={() => setCreating(true)}>
          <Plus className="h-4 w-4" /> Add Vehicle
        </Button>
      </div>

      <Card className="border-border/70 overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Vehicle</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Year / KM</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Flags</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {vehicles.map((v) => (
              <TableRow key={v.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <img src={v.images[0]} alt="" className="h-10 w-14 rounded object-cover" />
                    <div>
                      <div className="font-medium">{v.brand} {v.model}</div>
                      <div className="text-xs text-muted-foreground">{v.variant}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{formatPrice(v.price)}</TableCell>
                <TableCell className="text-sm">{v.manufacturingYear} · {formatKm(v.kilometers)}</TableCell>
                <TableCell>
                  <Select value={v.status} onValueChange={(s) => patch(v.id, { status: s as Vehicle["status"] })}>
                    <SelectTrigger className="w-32 h-8 text-xs"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="available">Available</SelectItem>
                      <SelectItem value="reserved">Reserved</SelectItem>
                      <SelectItem value="sold">Sold</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell>
                  <div className="flex gap-1 flex-wrap">
                    <ToggleFlag on={v.featured} onClick={() => patch(v.id, { featured: !v.featured })} label="Featured" />
                    <ToggleFlag on={v.certified} onClick={() => patch(v.id, { certified: !v.certified })} label="Certified" />
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex gap-1 justify-end">
                    <Button size="icon" variant="ghost" onClick={() => setEditing(v)}><Pencil className="h-4 w-4" /></Button>
                    <Button size="icon" variant="ghost" onClick={() => del(v.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {editing && <VehicleFormDialog vehicle={editing} onClose={() => setEditing(null)} onSaved={refresh} />}
      {creating && <VehicleFormDialog onClose={() => setCreating(false)} onSaved={refresh} />}
    </div>
  );
}

function ToggleFlag({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button onClick={onClick} className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${on ? "gold-gradient text-charcoal border-transparent" : "border-border text-muted-foreground"}`}>
      {label}
    </button>
  );
}

function VehicleFormDialog({ vehicle, onClose, onSaved }: { vehicle?: Vehicle; onClose: () => void; onSaved: () => void }) {
  const [f, setF] = useState({
    brand: vehicle?.brand ?? "",
    model: vehicle?.model ?? "",
    variant: vehicle?.variant ?? "",
    price: vehicle?.price ?? 500000,
    manufacturingYear: vehicle?.manufacturingYear ?? 2022,
    kilometers: vehicle?.kilometers ?? 20000,
    fuelType: vehicle?.fuelType ?? "Petrol",
    transmission: vehicle?.transmission ?? "Automatic",
    color: vehicle?.color ?? "White",
    description: vehicle?.description ?? "",
    image: vehicle?.images?.[0] ?? "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80",
  });

  const save = async () => {
    if (!f.brand || !f.model) return toast.error("Brand and model required");
    const slug = `${f.brand}-${f.model}-${f.manufacturingYear}`.toLowerCase().replace(/\s+/g, "-");
    if (vehicle) {
      await api.updateVehicle(vehicle.id, { ...f, images: [f.image] } as unknown as Partial<Vehicle>);
      toast.success("Vehicle updated");
    } else {
      await api.createVehicle({
        slug, brand: f.brand, model: f.model, variant: f.variant, price: f.price, negotiable: true,
        manufacturingYear: f.manufacturingYear, registrationYear: f.manufacturingYear,
        fuelType: f.fuelType as Vehicle["fuelType"], transmission: f.transmission as Vehicle["transmission"],
        bodyType: "Sedan", kilometers: f.kilometers, owner: "1st", color: f.color,
        engineCC: 1500, horsepower: 100, seatingCapacity: 5, mileage: "16 kmpl",
        registrationState: "Maharashtra", insuranceValidity: "N/A", fitnessCertificate: "Valid",
        rcStatus: "Original", serviceHistory: "Available", numberOfKeys: 2,
        accidentHistory: "No accidents", loanStatus: "Loan-free", rtoDetails: "MH-01",
        location: "Sunshine Showroom", city: "Mumbai", state: "Maharashtra",
        status: "available", featured: false, certified: false, warranty: false,
        recentlyAdded: true, hotDeal: false,
        images: [f.image], interiorImages: [], exteriorImages: [], videos: [],
        description: f.description, highlights: [], features: [], accessories: [],
      });
      toast.success("Vehicle added");
    }
    onSaved();
    onClose();
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{vehicle ? "Edit Vehicle" : "Add Vehicle"}</DialogTitle>
        </DialogHeader>
        <div className="grid md:grid-cols-2 gap-4">
          <div><Label>Brand</Label>
            <Select value={f.brand} onValueChange={(v) => setF({ ...f, brand: v })}>
              <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
              <SelectContent>{BRANDS.map((b) => <SelectItem key={b.name} value={b.name}>{b.name}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div><Label>Model</Label><Input value={f.model} onChange={(e) => setF({ ...f, model: e.target.value })} /></div>
          <div><Label>Variant</Label><Input value={f.variant} onChange={(e) => setF({ ...f, variant: e.target.value })} /></div>
          <div><Label>Price (₹)</Label><Input type="number" value={f.price} onChange={(e) => setF({ ...f, price: +e.target.value })} /></div>
          <div><Label>Year</Label><Input type="number" value={f.manufacturingYear} onChange={(e) => setF({ ...f, manufacturingYear: +e.target.value })} /></div>
          <div><Label>Kilometers</Label><Input type="number" value={f.kilometers} onChange={(e) => setF({ ...f, kilometers: +e.target.value })} /></div>
          <div><Label>Fuel</Label>
            <Select value={f.fuelType} onValueChange={(v) => setF({ ...f, fuelType: v as Vehicle["fuelType"] })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{["Petrol","Diesel","Electric","Hybrid","CNG"].map((x) => <SelectItem key={x} value={x}>{x}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div><Label>Transmission</Label>
            <Select value={f.transmission} onValueChange={(v) => setF({ ...f, transmission: v as Vehicle["transmission"] })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value="Manual">Manual</SelectItem><SelectItem value="Automatic">Automatic</SelectItem></SelectContent>
            </Select>
          </div>
          <div><Label>Color</Label><Input value={f.color} onChange={(e) => setF({ ...f, color: e.target.value })} /></div>
          <div className="md:col-span-2"><Label>Image URL</Label><Input value={f.image} onChange={(e) => setF({ ...f, image: e.target.value })} /></div>
          <div className="md:col-span-2"><Label>Description</Label><Textarea rows={4} value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} /></div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={save} className="gold-gradient text-charcoal font-semibold">{vehicle ? "Save Changes" : "Add Vehicle"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function SellAdmin() {
  const qc = useQueryClient();
  const { data: requests = [] } = useQuery({ queryKey: ["sell-requests"], queryFn: api.listSellRequests });
  const [view, setView] = useState<SellRequest | null>(null);

  const approve = async (id: string) => {
    await api.approveSellRequest(id);
    qc.invalidateQueries({ queryKey: ["sell-requests"] });
    qc.invalidateQueries({ queryKey: ["vehicles"] });
    toast.success("Approved and published to inventory");
    setView(null);
  };
  const reject = async (id: string) => {
    await api.rejectSellRequest(id);
    qc.invalidateQueries({ queryKey: ["sell-requests"] });
    toast.success("Rejected");
    setView(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Sell Your Car Requests</h1>
        <p className="text-muted-foreground">{requests.filter((r) => r.status === "Pending").length} pending review</p>
      </div>

      <Tabs defaultValue="Pending">
        <TabsList>
          <TabsTrigger value="Pending">Pending</TabsTrigger>
          <TabsTrigger value="Approved">Approved</TabsTrigger>
          <TabsTrigger value="Rejected">Rejected</TabsTrigger>
        </TabsList>
        {(["Pending", "Approved", "Rejected"] as const).map((status) => (
          <TabsContent key={status} value={status}>
            <Card className="border-border/70 overflow-x-auto mt-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Vehicle</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Expected</TableHead>
                    <TableHead>Submitted</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {requests.filter((r) => r.status === status).map((r) => (
                    <TableRow key={r.id}>
                      <TableCell>
                        <div className="font-medium">{r.brand} {r.model}</div>
                        <div className="text-xs text-muted-foreground">{r.manufacturingYear} · {r.variant}</div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{r.customerName}</div>
                        <div className="text-xs text-muted-foreground">{r.phone}</div>
                      </TableCell>
                      <TableCell>{formatPrice(r.expectedPrice)}</TableCell>
                      <TableCell className="text-xs">{new Date(r.createdAt).toLocaleDateString("en-IN")}</TableCell>
                      <TableCell className="text-right">
                        <Button size="sm" variant="outline" onClick={() => setView(r)}>Review</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                  {requests.filter((r) => r.status === status).length === 0 && (
                    <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground py-10">No {status.toLowerCase()} requests</TableCell></TableRow>
                  )}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>
        ))}
      </Tabs>

      {view && (
        <Dialog open onOpenChange={() => setView(null)}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader><DialogTitle>{view.brand} {view.model} {view.variant} · {view.manufacturingYear}</DialogTitle></DialogHeader>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <img src={view.images[0]} className="w-full aspect-[16/10] object-cover rounded-lg" alt="" />
                <div><div className="text-xs uppercase text-muted-foreground">Description</div><p className="text-sm mt-1">{view.description}</p></div>
              </div>
              <div className="space-y-2 text-sm">
                <Info label="Customer" value={view.customerName} />
                <Info label="Phone" value={view.phone} />
                <Info label="Email" value={view.email} />
                <Info label="Location" value={`${view.city}, ${view.state}`} />
                <Info label="Fuel" value={view.fuelType} />
                <Info label="Transmission" value={view.transmission} />
                <Info label="Kilometers" value={formatKm(view.kilometers)} />
                <Info label="Owner" value={view.owner} />
                <Info label="Color" value={view.color} />
                <Info label="Engine" value={`${view.engineCC} cc`} />
                <Info label="Expected Price" value={formatPrice(view.expectedPrice)} />
              </div>
            </div>
            {view.status === "Pending" && (
              <DialogFooter>
                <Button variant="outline" onClick={() => reject(view.id)}><X className="h-4 w-4" /> Reject</Button>
                <Button onClick={() => approve(view.id)} className="gold-gradient text-charcoal font-semibold"><Check className="h-4 w-4" /> Approve & Publish</Button>
              </DialogFooter>
            )}
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-border/60 py-1.5">
      <span className="text-muted-foreground text-xs uppercase tracking-wider">{label}</span>
      <span className="font-medium text-right">{value}</span>
    </div>
  );
}

function InquiriesAdmin() {
  const qc = useQueryClient();
  const { data: inquiries = [] } = useQuery({ queryKey: ["inquiries"], queryFn: api.listInquiries });
  const { data: vehicles = [] } = useQuery({ queryKey: ["vehicles"], queryFn: api.listVehicles });

  const setStatus = async (id: string, s: Inquiry["status"]) => {
    await api.updateInquiryStatus(id, s);
    qc.invalidateQueries({ queryKey: ["inquiries"] });
  };
  const vehLabel = (id?: string) => {
    const v = vehicles.find((x) => x.id === id);
    return v ? `${v.brand} ${v.model}` : "—";
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Inquiries</h1>
        <p className="text-muted-foreground">{inquiries.length} total leads</p>
      </div>
      <Card className="border-border/70 overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Vehicle</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inquiries.map((i) => (
              <TableRow key={i.id}>
                <TableCell>
                  <div className="font-medium">{i.customerName}</div>
                  <div className="text-xs text-muted-foreground">{i.phone} · {i.email}</div>
                </TableCell>
                <TableCell className="text-sm">{vehLabel(i.vehicleId)}</TableCell>
                <TableCell><Badge variant="outline">{i.type}</Badge></TableCell>
                <TableCell className="text-xs">{new Date(i.createdAt).toLocaleString("en-IN")}</TableCell>
                <TableCell>
                  <Select value={i.status} onValueChange={(v) => setStatus(i.id, v as Inquiry["status"])}>
                    <SelectTrigger className="w-36 h-8 text-xs"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {(["New","Contacted","Follow-up","Negotiation","Closed"] as const).map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
