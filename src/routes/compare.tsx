import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Scale, X, Check, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { api, formatKm, formatPrice } from "@/lib/api";
import { useCompare } from "@/lib/store";

export const Route = createFileRoute("/compare")({
  head: () => ({ meta: [{ title: "Compare Cars — Sunshine Cars" }] }),
  component: ComparePage,
});

function ComparePage() {
  const compare = useCompare();
  const { data: vehicles = [] } = useQuery({ queryKey: ["vehicles"], queryFn: api.listVehicles });
  const items = vehicles.filter((v) => compare.ids.includes(v.id));

  return (
    <div className="container-x py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl md:text-4xl font-bold">Compare Cars</h1>
          <p className="text-muted-foreground mt-1">Side-by-side spec comparison</p>
        </div>
        {items.length > 0 && <Button variant="outline" onClick={compare.clear}>Clear all</Button>}
      </div>

      {items.length === 0 ? (
        <div className="text-center py-20 border border-dashed rounded-2xl">
          <Scale className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <div className="font-display text-2xl mb-2">Nothing to compare yet</div>
          <p className="text-muted-foreground mb-6">Add up to 4 cars using the compare icon.</p>
          <Link to="/vehicles"><Button className="gold-gradient text-charcoal font-semibold">Browse Cars</Button></Link>
        </div>
      ) : (
        <Card className="overflow-x-auto border-border/70">
          <table className="w-full min-w-[720px]">
            <thead>
              <tr>
                <th className="text-left p-4 bg-muted/50 w-40 text-xs uppercase tracking-wider text-muted-foreground">Specification</th>
                {items.map((v) => (
                  <th key={v.id} className="p-4 min-w-[220px] align-top">
                    <div className="relative">
                      <button onClick={() => compare.remove(v.id)} className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-muted hover:bg-destructive hover:text-destructive-foreground grid place-items-center">
                        <X className="h-3 w-3" />
                      </button>
                      <img src={v.images[0]} className="w-full aspect-[16/10] rounded-lg object-cover mb-3" alt="" />
                      <div className="text-left">
                        <div className="text-[10px] uppercase text-muted-foreground">{v.brand}</div>
                        <div className="font-display font-semibold text-sm truncate">{v.model}</div>
                        <div className="text-xs text-muted-foreground truncate">{v.variant}</div>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["Price", (v: typeof items[number]) => formatPrice(v.price)],
                ["Year", (v: typeof items[number]) => String(v.manufacturingYear)],
                ["Kilometers", (v: typeof items[number]) => formatKm(v.kilometers)],
                ["Fuel", (v: typeof items[number]) => v.fuelType],
                ["Transmission", (v: typeof items[number]) => v.transmission],
                ["Body Type", (v: typeof items[number]) => v.bodyType],
                ["Engine", (v: typeof items[number]) => `${v.engineCC} cc`],
                ["Horsepower", (v: typeof items[number]) => `${v.horsepower} bhp`],
                ["Mileage", (v: typeof items[number]) => v.mileage],
                ["Owner", (v: typeof items[number]) => v.owner],
                ["Color", (v: typeof items[number]) => v.color],
                ["Seating", (v: typeof items[number]) => String(v.seatingCapacity)],
                ["Certified", (v: typeof items[number]) => v.certified ? <Check className="h-4 w-4 text-success mx-auto" /> : <Minus className="h-4 w-4 text-muted-foreground mx-auto" />],
                ["Warranty", (v: typeof items[number]) => v.warranty ? <Check className="h-4 w-4 text-success mx-auto" /> : <Minus className="h-4 w-4 text-muted-foreground mx-auto" />],
                ["Location", (v: typeof items[number]) => v.city],
              ].map(([label, fn]) => (
                <tr key={label as string} className="border-t border-border/60">
                  <td className="p-4 bg-muted/30 text-xs font-semibold uppercase text-muted-foreground">{label as string}</td>
                  {items.map((v) => (
                    <td key={v.id} className="p-4 text-sm text-center">{(fn as (v: typeof items[number]) => React.ReactNode)(v)}</td>
                  ))}
                </tr>
              ))}
              <tr className="border-t border-border/60">
                <td className="p-4"></td>
                {items.map((v) => (
                  <td key={v.id} className="p-4 text-center">
                    <Link to="/vehicles/$slug" params={{ slug: v.slug }}>
                      <Button size="sm" className="gold-gradient text-charcoal font-semibold">View Details</Button>
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}
