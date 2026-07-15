import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Heart, Scale, Share2, Printer, Download, Phone, MessageCircle, MapPin, Fuel, Gauge, Calendar, Settings, Palette, Users, Zap, ShieldCheck, BadgeCheck, ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { VehicleCard } from "@/components/vehicle/VehicleCard";
import { api, formatKm, formatPrice } from "@/lib/api";
import { useCompare, useRecentlyViewed, useWishlist } from "@/lib/store";
import { toast } from "sonner";
import type { Inquiry } from "@/lib/types";

export const Route = createFileRoute("/vehicles/$slug")({
  loader: async ({ params, context }) => {
    const v = await context.queryClient.ensureQueryData({
      queryKey: ["vehicle", params.slug],
      queryFn: () => api.getVehicle(params.slug),
    });
    if (!v) throw notFound();
    return { vehicle: v };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.vehicle.brand} ${loaderData.vehicle.model} ${loaderData.vehicle.manufacturingYear} — Sunshine Cars` },
          { name: "description", content: loaderData.vehicle.description.slice(0, 155) },
          { property: "og:image", content: loaderData.vehicle.images[0] },
        ]
      : [{ title: "Vehicle not found" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="container-x py-24 text-center">
      <h1 className="font-display text-3xl">Vehicle not found</h1>
      <Link to="/vehicles" className="text-gold mt-4 inline-block">Back to inventory</Link>
    </div>
  ),
  component: VehicleDetail,
});

function VehicleDetail() {
  const { vehicle } = Route.useLoaderData();
  const { data: allVehicles = [] } = useQuery({ queryKey: ["vehicles"], queryFn: api.listVehicles });
  const wishlist = useWishlist();
  const compare = useCompare();
  const recent = useRecentlyViewed();
  const [activeImg, setActiveImg] = useState(0);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryType, setInquiryType] = useState<Inquiry["type"]>("Inquiry");
  const [form, setForm] = useState({ customerName: "", phone: "", email: "", message: "" });

  useEffect(() => { recent.add(vehicle.id); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [vehicle.id]);

  const gallery = [...vehicle.images, ...vehicle.exteriorImages, ...vehicle.interiorImages].filter(Boolean);
  const similar = allVehicles.filter((v) => v.id !== vehicle.id && (v.brand === vehicle.brand || v.bodyType === vehicle.bodyType)).slice(0, 4);
  const recentlyViewed = allVehicles.filter((v) => v.id !== vehicle.id && recent.ids.includes(v.id));

  const submitInquiry = async () => {
    if (!form.customerName || !form.phone) return toast.error("Name and phone are required");
    await api.createInquiry({ vehicleId: vehicle.id, type: inquiryType, ...form });
    toast.success("Request sent! Our team will reach out shortly.");
    setInquiryOpen(false);
    setForm({ customerName: "", phone: "", email: "", message: "" });
  };

  const openInquiry = (type: Inquiry["type"]) => { setInquiryType(type); setInquiryOpen(true); };
  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: `${vehicle.brand} ${vehicle.model}`, url });
      else { await navigator.clipboard.writeText(url); toast.success("Link copied"); }
    } catch { /* ignore */ }
  };
  const whatsapp = () => {
    const text = encodeURIComponent(`Hi, I'm interested in the ${vehicle.brand} ${vehicle.model} ${vehicle.variant} (${formatPrice(vehicle.price)}) listed on Sunshine Cars.`);
    window.open(`https://wa.me/919999999999?text=${text}`, "_blank");
  };
  const print = () => window.print();

  const specs: { label: string; value: string | number; icon?: React.ElementType }[] = [
    { label: "Year", value: vehicle.manufacturingYear, icon: Calendar },
    { label: "Kilometers", value: formatKm(vehicle.kilometers), icon: Gauge },
    { label: "Fuel", value: vehicle.fuelType, icon: Fuel },
    { label: "Transmission", value: vehicle.transmission, icon: Settings },
    { label: "Color", value: vehicle.color, icon: Palette },
    { label: "Seating", value: `${vehicle.seatingCapacity} seater`, icon: Users },
    { label: "Engine", value: `${vehicle.engineCC} cc`, icon: Zap },
    { label: "Owner", value: vehicle.owner, icon: BadgeCheck },
  ];

  return (
    <>
      <div className="container-x py-6">
        <Link to="/vehicles" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-gold">
          <ArrowLeft className="h-4 w-4" /> Back to vehicles
        </Link>
      </div>

      <div className="container-x pb-16 grid lg:grid-cols-[1.4fr_1fr] gap-10">
        <div>
          {/* Gallery */}
          <div className="relative rounded-2xl overflow-hidden bg-muted aspect-[16/10]">
            <img src={gallery[activeImg]} alt={vehicle.model} className="h-full w-full object-cover" />
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {vehicle.featured && <Badge className="gold-gradient text-charcoal border-0">Featured</Badge>}
              {vehicle.certified && <Badge className="bg-success text-success-foreground border-0">Certified</Badge>}
              {vehicle.warranty && <Badge className="bg-primary text-primary-foreground border-0">Warranty</Badge>}
            </div>
          </div>
          {gallery.length > 1 && (
            <div className="mt-3 grid grid-cols-5 gap-2">
              {gallery.slice(0, 10).map((src, i) => (
                <button key={i} onClick={() => setActiveImg(i)}
                  className={`aspect-[4/3] rounded-lg overflow-hidden border-2 ${i === activeImg ? "border-gold" : "border-transparent opacity-70 hover:opacity-100"}`}>
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Description tabs */}
          <div className="mt-10">
            <Tabs defaultValue="overview">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="specs">Specifications</TabsTrigger>
                <TabsTrigger value="features">Features</TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
              </TabsList>
              <TabsContent value="overview" className="mt-6 space-y-5">
                <p className="text-foreground/90 leading-relaxed">{vehicle.description}</p>
                {vehicle.highlights.length > 0 && (
                  <div>
                    <h3 className="font-display text-xl mb-3">Key Highlights</h3>
                    <div className="flex flex-wrap gap-2">
                      {vehicle.highlights.map((h: string) => <Badge key={h} variant="secondary" className="px-3 py-1">{h}</Badge>)}
                    </div>
                  </div>
                )}
              </TabsContent>
              <TabsContent value="specs" className="mt-6">
                <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
                  {[
                    ["Brand", vehicle.brand], ["Model", vehicle.model], ["Variant", vehicle.variant],
                    ["Manufacturing Year", vehicle.manufacturingYear], ["Registration Year", vehicle.registrationYear],
                    ["Fuel Type", vehicle.fuelType], ["Transmission", vehicle.transmission], ["Body Type", vehicle.bodyType],
                    ["Kilometers Driven", formatKm(vehicle.kilometers)], ["Owner", vehicle.owner], ["Color", vehicle.color],
                    ["Engine", `${vehicle.engineCC} cc`], ["Horsepower", `${vehicle.horsepower} bhp`],
                    ["Seating Capacity", vehicle.seatingCapacity], ["Mileage", vehicle.mileage],
                    ["Registration State", vehicle.registrationState], ["Insurance", vehicle.insuranceValidity],
                    ["Fitness Certificate", vehicle.fitnessCertificate], ["RC Status", vehicle.rcStatus],
                    ["Service History", vehicle.serviceHistory], ["Number of Keys", vehicle.numberOfKeys],
                    ["Accident History", vehicle.accidentHistory], ["Loan Status", vehicle.loanStatus],
                    ["RTO", vehicle.rtoDetails],
                  ].map(([k, v]) => (
                    <div key={k as string} className="flex justify-between border-b border-border/60 py-2 text-sm gap-4">
                      <dt className="text-muted-foreground">{k}</dt>
                      <dd className="font-medium text-right">{String(v)}</dd>
                    </div>
                  ))}
                </dl>
              </TabsContent>
              <TabsContent value="features" className="mt-6">
                <div className="grid sm:grid-cols-2 gap-2">
                  {vehicle.features.map((f: string) => (
                    <div key={f} className="flex items-center gap-2 text-sm py-1.5">
                      <ShieldCheck className="h-4 w-4 text-gold shrink-0" /> {f}
                    </div>
                  ))}
                </div>
                {vehicle.accessories.length > 0 && (
                  <div className="mt-6">
                    <h4 className="font-semibold mb-2">Accessories included</h4>
                    <div className="flex flex-wrap gap-2">
                      {vehicle.accessories.map((a: string) => <Badge key={a} variant="outline">{a}</Badge>)}
                    </div>
                  </div>
                )}
              </TabsContent>
              <TabsContent value="documents" className="mt-6 text-sm text-muted-foreground space-y-2">
                <div>RC Status: <span className="text-foreground font-medium">{vehicle.rcStatus}</span></div>
                <div>Insurance Validity: <span className="text-foreground font-medium">{vehicle.insuranceValidity}</span></div>
                <div>Fitness Certificate: <span className="text-foreground font-medium">{vehicle.fitnessCertificate}</span></div>
                <div>RTO: <span className="text-foreground font-medium">{vehicle.rtoDetails}</span></div>
                <div>Loan Status: <span className="text-foreground font-medium">{vehicle.loanStatus}</span></div>
                <div>Service History: <span className="text-foreground font-medium">{vehicle.serviceHistory}</span></div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Sticky info panel */}
        <aside>
          <div className="lg:sticky lg:top-24 space-y-5">
            <Card className="p-6 border-border/70 shadow-luxe">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">{vehicle.brand}</div>
              <h1 className="font-display text-2xl md:text-3xl font-bold mt-1">{vehicle.model}</h1>
              <div className="text-sm text-muted-foreground">{vehicle.variant}</div>

              <div className="mt-4 flex items-baseline gap-3">
                <div className="font-display text-3xl font-bold text-gold-gradient">{formatPrice(vehicle.price)}</div>
                {vehicle.negotiable && <Badge variant="outline">Negotiable</Badge>}
              </div>
              {vehicle.priceDrop && <div className="text-sm text-destructive mt-1">↓ Price dropped by {formatPrice(vehicle.priceDrop)}</div>}

              <div className="mt-5 grid grid-cols-2 gap-3">
                {specs.slice(0, 6).map((s) => (
                  <div key={s.label} className="text-sm">
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{s.label}</div>
                    <div className="font-medium">{s.value}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" /> {vehicle.location}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2">
                <Button className="gold-gradient text-charcoal font-semibold shadow-gold col-span-2" onClick={() => openInquiry("Inquiry")}>
                  Send Inquiry
                </Button>
                <Button variant="outline" onClick={() => openInquiry("Test Drive")}>Test Drive</Button>
                <Button variant="outline" onClick={() => openInquiry("Best Price")}>Best Price</Button>
                <Button variant="outline" onClick={() => openInquiry("Callback")}>Callback</Button>
                <Button variant="outline" onClick={() => openInquiry("Visit")}>Schedule Visit</Button>
                <Button className="col-span-2 bg-[#25D366] text-white hover:bg-[#25D366]/90" onClick={whatsapp}>
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </Button>
              </div>

              <div className="mt-4 flex justify-between text-xs">
                <button onClick={() => wishlist.toggle(vehicle.id)} className="inline-flex items-center gap-1 hover:text-gold">
                  <Heart className={`h-4 w-4 ${wishlist.has(vehicle.id) ? "fill-destructive text-destructive" : ""}`} /> Wishlist
                </button>
                <button onClick={() => compare.toggle(vehicle.id)} className="inline-flex items-center gap-1 hover:text-gold">
                  <Scale className={`h-4 w-4 ${compare.has(vehicle.id) ? "text-gold" : ""}`} /> Compare
                </button>
                <button onClick={share} className="inline-flex items-center gap-1 hover:text-gold">
                  <Share2 className="h-4 w-4" /> Share
                </button>
                <button onClick={print} className="inline-flex items-center gap-1 hover:text-gold">
                  <Printer className="h-4 w-4" /> Print
                </button>
              </div>
            </Card>

            <Card className="p-5 border-border/70">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full gold-gradient grid place-items-center">
                  <Phone className="h-5 w-5 text-charcoal" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Call our advisor</div>
                  <a href="tel:+919999999999" className="font-display text-lg font-bold">+91 99999 99999</a>
                </div>
              </div>
            </Card>
          </div>
        </aside>
      </div>

      {/* Similar */}
      {similar.length > 0 && (
        <section className="container-x pb-16">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">Similar Cars</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {similar.map((v) => <VehicleCard key={v.id} vehicle={v} />)}
          </div>
        </section>
      )}
      {recentlyViewed.length > 0 && (
        <section className="container-x pb-20">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">Recently Viewed</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recentlyViewed.slice(0, 4).map((v) => <VehicleCard key={v.id} vehicle={v} />)}
          </div>
        </section>
      )}

      {/* Inquiry Dialog */}
      <Dialog open={inquiryOpen} onOpenChange={setInquiryOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{inquiryType} · {vehicle.brand} {vehicle.model}</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <Select value={inquiryType} onValueChange={(v) => setInquiryType(v as Inquiry["type"])}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Inquiry">General Inquiry</SelectItem>
                <SelectItem value="Callback">Request Callback</SelectItem>
                <SelectItem value="Test Drive">Book Test Drive</SelectItem>
                <SelectItem value="Best Price">Ask Best Price</SelectItem>
                <SelectItem value="Visit">Schedule Visit</SelectItem>
              </SelectContent>
            </Select>
            <div><Label>Full name</Label><Input value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} /></div>
            <div><Label>Phone</Label><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91" /></div>
            <div><Label>Email</Label><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            <div><Label>Message (optional)</Label><Textarea rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></div>
            <Button onClick={submitInquiry} className="w-full gold-gradient text-charcoal font-semibold">Submit Request</Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
