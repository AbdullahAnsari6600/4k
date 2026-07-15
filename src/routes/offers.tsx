import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Sparkles, Gift, ShieldCheck, TrendingDown } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { VehicleCard } from "@/components/vehicle/VehicleCard";
import { api } from "@/lib/api";

export const Route = createFileRoute("/offers")({
  head: () => ({ meta: [{ title: "Offers & Deals — Sunshine Cars" }, { name: "description", content: "Festival offers, exchange bonuses, warranty upgrades and price drops on certified pre-owned cars." }] }),
  component: OffersPage,
});

const offerBlocks = [
  { icon: Sparkles, title: "Festival Offers", tag: "Save up to ₹1,00,000", desc: "Special festive pricing across our top models. Limited time only.", accent: "gold-gradient" },
  { icon: Gift, title: "Exchange Bonus", tag: "Extra ₹50,000 off", desc: "Trade in your old car and unlock exclusive exchange rewards.", accent: "bg-charcoal text-white" },
  { icon: ShieldCheck, title: "Extended Warranty", tag: "Free 6-month extension", desc: "Peace of mind, extended. On all certified pre-owned cars.", accent: "bg-primary text-primary-foreground" },
  { icon: TrendingDown, title: "Price Drop", tag: "Prices reduced this week", desc: "Fresh price drops on select luxury inventory.", accent: "bg-destructive text-destructive-foreground" },
];

function OffersPage() {
  const { data: vehicles = [] } = useQuery({ queryKey: ["vehicles"], queryFn: api.listVehicles });
  const hot = vehicles.filter((v) => v.hotDeal || v.priceDrop);

  return (
    <>
      <section className="bg-gradient-to-b from-gold-soft to-transparent">
        <div className="container-x py-14 text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.3em] text-gold mb-3">Limited time</div>
          <h1 className="font-display text-4xl md:text-5xl font-bold">Offers & Deals</h1>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">Handpicked promotions to make your dream car more affordable.</p>
        </div>
      </section>

      <section className="container-x -mt-6 pb-16">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {offerBlocks.map((o) => (
            <Card key={o.title} className={`p-6 border-0 ${o.accent} shadow-luxe`}>
              <o.icon className="h-8 w-8 mb-3" />
              <div className="text-xs uppercase tracking-wider opacity-80 mb-1">{o.tag}</div>
              <div className="font-display text-xl font-bold">{o.title}</div>
              <p className="text-sm opacity-90 mt-2">{o.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="container-x pb-20">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-2">Hot Deals</div>
            <h2 className="font-display text-3xl font-bold">Cars on Special Pricing</h2>
          </div>
          <Link to="/vehicles"><Button variant="outline">View all inventory</Button></Link>
        </div>
        {hot.length === 0 ? (
          <div className="text-center py-16 border border-dashed rounded-2xl text-muted-foreground">No active deals right now — check back soon.</div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {hot.map((v) => <VehicleCard key={v.id} vehicle={v} />)}
          </div>
        )}
      </section>
    </>
  );
}
