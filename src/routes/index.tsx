import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Search, ShieldCheck, BadgeCheck, Sparkles, HandCoins, Wrench, Star, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { VehicleCard } from "@/components/vehicle/VehicleCard";
import { api } from "@/lib/api";
import { BRANDS } from "@/lib/mock-data";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: Home,
});

function Section({
  eyebrow, title, subtitle, children, ctaTo, ctaLabel,
}: { eyebrow?: string; title: string; subtitle?: string; children: React.ReactNode; ctaTo?: string; ctaLabel?: string }) {
  return (
    <section className="container-x py-16 md:py-20">
      <div className="flex items-end justify-between mb-8 gap-4">
        <div>
          {eyebrow && <div className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-2">{eyebrow}</div>}
          <h2 className="font-display text-3xl md:text-4xl font-bold">{title}</h2>
          {subtitle && <p className="text-muted-foreground mt-2 max-w-2xl">{subtitle}</p>}
        </div>
        {ctaTo && (
          <Link to={ctaTo} className="hidden md:inline-flex items-center gap-1 text-sm font-medium hover:text-gold">
            {ctaLabel ?? "View all"} <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

function Home() {
  const { data: vehicles = [] } = useQuery({ queryKey: ["vehicles"], queryFn: api.listVehicles });
  const featured = vehicles.filter((v) => v.featured).slice(0, 6);
  const certified = vehicles.filter((v) => v.certified).slice(0, 4);
  const recent = [...vehicles].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)).slice(0, 4);
  const luxury = vehicles.filter((v) => v.price >= 3000000).slice(0, 4);
  const budget = vehicles.filter((v) => v.price < 1500000).slice(0, 4);
  const hot = vehicles.filter((v) => v.hotDeal).slice(0, 4);

  const [q, setQ] = useState({ brand: "", budget: "", body: "" });

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=2000&q=80"
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 hero-overlay" />
        </div>
        <div className="relative container-x pt-24 pb-32 md:pt-32 md:pb-40 text-white">
          <div className="max-w-3xl animate-fade-up">
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-gold mb-4">Sunshine Cars · Est. 2004</div>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05]">
              Certified Pre-Owned. <br />
              <span className="text-gold-gradient">Uncompromised Luxury.</span>
            </h1>
            <p className="mt-6 text-lg text-white/80 max-w-xl">
              India's most trusted destination for premium pre-owned cars — inspected, certified and delivered with warranty.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/vehicles">
                <Button size="lg" className="gold-gradient text-charcoal font-semibold shadow-gold hover:opacity-90">
                  Browse Inventory <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/sell">
                <Button size="lg" variant="outline" className="border-white/40 bg-white/5 text-white hover:bg-white hover:text-charcoal">
                  Sell Your Car
                </Button>
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 max-w-lg">
              <div><div className="font-display text-2xl font-bold text-gold">20+</div><div className="text-xs text-white/70">Years of trust</div></div>
              <div><div className="font-display text-2xl font-bold text-gold">15k+</div><div className="text-xs text-white/70">Cars delivered</div></div>
              <div><div className="font-display text-2xl font-bold text-gold">200+</div><div className="text-xs text-white/70">Point inspection</div></div>
            </div>
          </div>
        </div>

        {/* Search bar */}
        <div className="relative container-x -mt-16 md:-mt-14 z-10">
          <Card className="p-4 md:p-6 shadow-luxe border-border/70">
            <div className="grid gap-3 md:grid-cols-[1fr_1fr_1fr_auto]">
              <Select value={q.brand} onValueChange={(v) => setQ({ ...q, brand: v })}>
                <SelectTrigger><SelectValue placeholder="Any brand" /></SelectTrigger>
                <SelectContent>
                  {BRANDS.map((b) => <SelectItem key={b.name} value={b.name}>{b.name}</SelectItem>)}
                </SelectContent>
              </Select>
              <Select value={q.budget} onValueChange={(v) => setQ({ ...q, budget: v })}>
                <SelectTrigger><SelectValue placeholder="Budget" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="0-1000000">Under ₹10 L</SelectItem>
                  <SelectItem value="1000000-2500000">₹10 L – ₹25 L</SelectItem>
                  <SelectItem value="2500000-5000000">₹25 L – ₹50 L</SelectItem>
                  <SelectItem value="5000000-100000000">Above ₹50 L</SelectItem>
                </SelectContent>
              </Select>
              <Select value={q.body} onValueChange={(v) => setQ({ ...q, body: v })}>
                <SelectTrigger><SelectValue placeholder="Body type" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Sedan">Sedan</SelectItem>
                  <SelectItem value="SUV">SUV</SelectItem>
                  <SelectItem value="Hatchback">Hatchback</SelectItem>
                  <SelectItem value="MUV">MUV</SelectItem>
                </SelectContent>
              </Select>
              <Link
                to="/vehicles"
                search={{ brand: q.brand || undefined, budget: q.budget || undefined, body: q.body || undefined } as never}
              >
                <Button size="lg" className="w-full gold-gradient text-charcoal font-semibold shadow-gold">
                  <Search className="h-4 w-4" /> Search
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>

      {/* Brands */}
      <section className="container-x py-14">
        <div className="text-center mb-8">
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-2">Trusted Marques</div>
          <h2 className="font-display text-2xl md:text-3xl font-bold">Available Brands</h2>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-3">
          {BRANDS.map((b) => (
            <Link
              key={b.name}
              to="/vehicles"
              search={{ brand: b.name } as never}
              className="aspect-square rounded-xl border border-border/70 bg-card hover:bg-accent hover:border-gold transition flex flex-col items-center justify-center gap-1 text-center p-2"
            >
              <div className="text-2xl">{b.logo}</div>
              <div className="text-[10px] font-medium leading-tight">{b.name}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <Section eyebrow="Handpicked" title="Featured Cars" subtitle="Our finest curated selection, ready for delivery." ctaTo="/vehicles" ctaLabel="View all">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((v) => <VehicleCard key={v.id} vehicle={v} />)}
        </div>
      </Section>

      {/* Certified */}
      <Section eyebrow="Peace of Mind" title="Certified Cars" subtitle="200-point inspected. Warranty backed. Guaranteed authenticity." ctaTo="/vehicles">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certified.map((v) => <VehicleCard key={v.id} vehicle={v} />)}
        </div>
      </Section>

      {/* Why Choose */}
      <section className="container-x py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-2">The Sunshine Promise</div>
          <h2 className="font-display text-3xl md:text-4xl font-bold">Why Choose Sunshine Cars</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: ShieldCheck, title: "200-Point Inspection", desc: "Every car mechanically and cosmetically certified." },
            { icon: BadgeCheck, title: "Warranty Included", desc: "Up to 1-year comprehensive engine & transmission cover." },
            { icon: HandCoins, title: "Transparent Pricing", desc: "No hidden fees. Best price guaranteed on every deal." },
            { icon: Wrench, title: "Complete Service History", desc: "Verified odometer & documented service records." },
          ].map((f) => (
            <Card key={f.title} className="p-6 text-center hover:shadow-luxe transition border-border/70">
              <div className="h-12 w-12 mx-auto rounded-full gold-gradient grid place-items-center mb-4 shadow-gold">
                <f.icon className="h-6 w-6 text-charcoal" />
              </div>
              <div className="font-display font-semibold text-lg mb-1">{f.title}</div>
              <div className="text-sm text-muted-foreground">{f.desc}</div>
            </Card>
          ))}
        </div>
      </section>

      {/* Recently Added */}
      <Section eyebrow="Just In" title="Recently Added" ctaTo="/vehicles">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {recent.map((v) => <VehicleCard key={v.id} vehicle={v} />)}
        </div>
      </Section>

      {/* Luxury */}
      <Section eyebrow="Above ₹30 L" title="Luxury Collection" ctaTo="/vehicles">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {luxury.map((v) => <VehicleCard key={v.id} vehicle={v} />)}
        </div>
      </Section>

      {/* Hot Deals */}
      <Section eyebrow="Save Big" title="Hot Deals" subtitle="Price-dropped inventory, limited time." ctaTo="/offers">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {hot.map((v) => <VehicleCard key={v.id} vehicle={v} />)}
        </div>
      </Section>

      {/* Budget */}
      <Section eyebrow="Value" title="Budget Collection" subtitle="Reliable pre-owned cars under ₹15 L." ctaTo="/vehicles">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {budget.map((v) => <VehicleCard key={v.id} vehicle={v} />)}
        </div>
      </Section>

      {/* Sell Your Car CTA */}
      <section className="container-x py-16">
        <div className="relative rounded-3xl overflow-hidden bg-charcoal text-white p-10 md:p-16">
          <div className="absolute inset-0 opacity-30">
            <img src="https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1600&q=80" alt="" className="h-full w-full object-cover" />
          </div>
          <div className="relative grid md:grid-cols-[1.4fr_1fr] gap-8 items-center">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-3">Sell your car</div>
              <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight">Get the best price for your car — in 60 minutes.</h2>
              <p className="mt-4 text-white/80 max-w-lg">Free inspection. Instant valuation. Same-day payment. Zero paperwork stress.</p>
              <div className="mt-6 flex gap-3 flex-wrap">
                <Link to="/sell"><Button size="lg" className="gold-gradient text-charcoal font-semibold shadow-gold">Get Free Valuation <Sparkles className="h-4 w-4" /></Button></Link>
                <a href="tel:+919999999999"><Button size="lg" variant="outline" className="border-white/40 bg-white/5 text-white hover:bg-white hover:text-charcoal">Talk to Expert</Button></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Section eyebrow="What Our Customers Say" title="Loved by Thousands">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { name: "Ananya Reddy", city: "Hyderabad", stars: 5, text: "Bought my BMW X5 from Sunshine — the entire process was transparent and hassle-free. Highly recommended!" },
            { name: "Rohan Kapoor", city: "Delhi", stars: 5, text: "The certification and warranty gave me total peace of mind. Best pre-owned experience I've had." },
            { name: "Sneha Iyer", city: "Bangalore", stars: 5, text: "Sold my old Honda City in just 2 hours. Fair price, instant payment. Fantastic service." },
          ].map((t) => (
            <Card key={t.name} className="p-7 border-border/70">
              <Quote className="h-8 w-8 text-gold mb-4" />
              <p className="text-sm leading-relaxed text-foreground/90">"{t.text}"</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full gold-gradient grid place-items-center text-charcoal font-bold">{t.name[0]}</div>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.city}</div>
                </div>
                <div className="ml-auto flex text-gold">
                  {Array.from({ length: t.stars }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
              </div>
            </Card>
          ))}
        </div>
        <div className="text-center mt-10">
          <div className="inline-flex items-center gap-2 text-sm">
            <div className="flex text-gold">{Array.from({length: 5}).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
            <span className="font-semibold">4.9 / 5</span>
            <span className="text-muted-foreground">from 2,300+ Google reviews</span>
          </div>
        </div>
      </Section>
    </>
  );
}
