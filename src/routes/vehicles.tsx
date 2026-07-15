import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { z } from "zod";
import { SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { VehicleCard } from "@/components/vehicle/VehicleCard";
import { api, formatPrice } from "@/lib/api";
import { BRANDS } from "@/lib/mock-data";
import type { Vehicle } from "@/lib/types";

const searchSchema = z.object({
  brand: z.string().optional(),
  budget: z.string().optional(),
  body: z.string().optional(),
  fuel: z.string().optional(),
  certified: z.boolean().optional(),
  featured: z.boolean().optional(),
  q: z.string().optional(),
});

export const Route = createFileRoute("/vehicles")({
  validateSearch: searchSchema,
  head: () => ({ meta: [{ title: "Browse Cars — Sunshine Cars" }, { name: "description", content: "Explore certified pre-owned cars across all top brands. Filter by budget, fuel, body type, and more." }] }),
  component: VehiclesPage,
});

const BODY_TYPES = ["Sedan", "SUV", "Hatchback", "Coupe", "Convertible", "MUV"];
const FUEL_TYPES = ["Petrol", "Diesel", "Electric", "Hybrid", "CNG"];
const TRANSMISSIONS = ["Automatic", "Manual"];
const SORT: Record<string, (a: Vehicle, b: Vehicle) => number> = {
  latest: (a, b) => +new Date(b.createdAt) - +new Date(a.createdAt),
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
  km: (a, b) => a.kilometers - b.kilometers,
  newModel: (a, b) => b.manufacturingYear - a.manufacturingYear,
  oldModel: (a, b) => a.manufacturingYear - b.manufacturingYear,
};

function VehiclesPage() {
  const search = Route.useSearch();
  const { data: vehicles = [], isLoading } = useQuery({ queryKey: ["vehicles"], queryFn: api.listVehicles });

  const [brands, setBrands] = useState<string[]>(search.brand ? [search.brand] : []);
  const [fuels, setFuels] = useState<string[]>(search.fuel ? [search.fuel] : []);
  const [bodies, setBodies] = useState<string[]>(search.body ? [search.body] : []);
  const [txs, setTxs] = useState<string[]>([]);
  const [certOnly, setCertOnly] = useState(!!search.certified);
  const [featuredOnly, setFeaturedOnly] = useState(!!search.featured);
  const initialBudget = search.budget?.split("-").map(Number) ?? [0, 10000000];
  const [price, setPrice] = useState<[number, number]>([initialBudget[0] || 0, initialBudget[1] || 10000000]);
  const [yearMin, setYearMin] = useState<number>(2015);
  const [kmMax, setKmMax] = useState<number>(200000);
  const [sort, setSort] = useState("latest");
  const [q, setQ] = useState(search.q ?? "");

  const filtered = useMemo(() => {
    let out = vehicles.slice();
    if (q) {
      const s = q.toLowerCase();
      out = out.filter((v) => `${v.brand} ${v.model} ${v.variant}`.toLowerCase().includes(s));
    }
    if (brands.length) out = out.filter((v) => brands.includes(v.brand));
    if (fuels.length) out = out.filter((v) => fuels.includes(v.fuelType));
    if (bodies.length) out = out.filter((v) => bodies.includes(v.bodyType));
    if (txs.length) out = out.filter((v) => txs.includes(v.transmission));
    if (certOnly) out = out.filter((v) => v.certified);
    if (featuredOnly) out = out.filter((v) => v.featured);
    out = out.filter((v) => v.price >= price[0] && v.price <= price[1]);
    out = out.filter((v) => v.manufacturingYear >= yearMin);
    out = out.filter((v) => v.kilometers <= kmMax);
    out.sort(SORT[sort] ?? SORT.latest);
    return out;
  }, [vehicles, brands, fuels, bodies, txs, certOnly, featuredOnly, price, yearMin, kmMax, sort, q]);

  const toggle = (arr: string[], setter: (v: string[]) => void, val: string) =>
    setter(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);

  const reset = () => {
    setBrands([]); setFuels([]); setBodies([]); setTxs([]);
    setCertOnly(false); setFeaturedOnly(false);
    setPrice([0, 10000000]); setYearMin(2015); setKmMax(200000); setQ("");
  };

  const Filters = () => (
    <div className="space-y-6">
      <div>
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Search</Label>
        <Input placeholder="Search brand/model" value={q} onChange={(e) => setQ(e.target.value)} className="mt-2" />
      </div>
      <div>
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Brand</Label>
        <div className="mt-2 grid grid-cols-2 gap-1.5">
          {BRANDS.map((b) => (
            <label key={b.name} className="flex items-center gap-2 text-sm cursor-pointer py-1">
              <Checkbox checked={brands.includes(b.name)} onCheckedChange={() => toggle(brands, setBrands, b.name)} />
              <span className="truncate">{b.name}</span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Price · {formatPrice(price[0])} — {formatPrice(price[1])}</Label>
        <Slider value={price} onValueChange={(v) => setPrice([v[0], v[1]] as [number, number])} min={0} max={10000000} step={50000} className="mt-4" />
      </div>
      <div>
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Year: {yearMin}+</Label>
        <Slider value={[yearMin]} onValueChange={(v) => setYearMin(v[0])} min={2010} max={2025} step={1} className="mt-4" />
      </div>
      <div>
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Max KM: {kmMax.toLocaleString("en-IN")}</Label>
        <Slider value={[kmMax]} onValueChange={(v) => setKmMax(v[0])} min={5000} max={200000} step={5000} className="mt-4" />
      </div>
      <div>
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Fuel</Label>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {FUEL_TYPES.map((f) => (
            <button key={f} onClick={() => toggle(fuels, setFuels, f)}
              className={`px-3 py-1 text-xs rounded-full border ${fuels.includes(f) ? "gold-gradient text-charcoal border-transparent" : "border-border hover:bg-muted"}`}>
              {f}
            </button>
          ))}
        </div>
      </div>
      <div>
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Body</Label>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {BODY_TYPES.map((b) => (
            <button key={b} onClick={() => toggle(bodies, setBodies, b)}
              className={`px-3 py-1 text-xs rounded-full border ${bodies.includes(b) ? "gold-gradient text-charcoal border-transparent" : "border-border hover:bg-muted"}`}>
              {b}
            </button>
          ))}
        </div>
      </div>
      <div>
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Transmission</Label>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {TRANSMISSIONS.map((t) => (
            <button key={t} onClick={() => toggle(txs, setTxs, t)}
              className={`px-3 py-1 text-xs rounded-full border ${txs.includes(t) ? "gold-gradient text-charcoal border-transparent" : "border-border hover:bg-muted"}`}>
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <Checkbox checked={certOnly} onCheckedChange={(v) => setCertOnly(!!v)} /> Certified only
        </label>
        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <Checkbox checked={featuredOnly} onCheckedChange={(v) => setFeaturedOnly(!!v)} /> Featured only
        </label>
      </div>
      <Button onClick={reset} variant="outline" className="w-full"><X className="h-4 w-4" /> Reset filters</Button>
    </div>
  );

  return (
    <div className="container-x py-10">
      <div className="mb-8">
        <h1 className="font-display text-3xl md:text-4xl font-bold">Available Vehicles</h1>
        <p className="text-muted-foreground mt-1">{filtered.length} of {vehicles.length} cars</p>
      </div>
      <div className="grid lg:grid-cols-[280px_1fr] gap-8">
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-2xl border border-border/70 bg-card p-5">
            <Filters />
          </div>
        </aside>
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="lg:hidden">
                  <SlidersHorizontal className="h-4 w-4" /> Filters
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[320px] overflow-y-auto"><div className="pt-6"><Filters /></div></SheetContent>
            </Sheet>
            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger className="w-[200px] ml-auto"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="latest">Latest</SelectItem>
                <SelectItem value="low">Price: Low to High</SelectItem>
                <SelectItem value="high">Price: High to Low</SelectItem>
                <SelectItem value="km">Lowest KM</SelectItem>
                <SelectItem value="newModel">Newest Model</SelectItem>
                <SelectItem value="oldModel">Oldest Model</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {isLoading ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="aspect-[4/3] rounded-xl bg-muted animate-pulse" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-24 border border-dashed rounded-2xl">
              <div className="font-display text-2xl mb-2">No cars match your filters</div>
              <p className="text-muted-foreground mb-6">Try widening your budget or clearing filters.</p>
              <Button onClick={reset}>Reset Filters</Button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((v) => <VehicleCard key={v.id} vehicle={v} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
