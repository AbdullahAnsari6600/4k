import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Sparkles, CheckCircle2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api } from "@/lib/api";
import { BRANDS } from "@/lib/mock-data";
import { toast } from "sonner";
import { useState } from "react";

export const Route = createFileRoute("/sell")({
  head: () => ({ meta: [{ title: "Sell Your Car — Sunshine Cars" }, { name: "description", content: "Get a free instant valuation and same-day payment for your used car with Sunshine Cars." }] }),
  component: SellPage,
});

const schema = z.object({
  brand: z.string().min(1),
  model: z.string().min(1),
  variant: z.string().min(1),
  manufacturingYear: z.coerce.number().min(1990).max(2026),
  registrationYear: z.coerce.number().min(1990).max(2026),
  fuelType: z.enum(["Petrol", "Diesel", "Electric", "Hybrid", "CNG"]),
  transmission: z.enum(["Manual", "Automatic"]),
  kilometers: z.coerce.number().min(0),
  owner: z.enum(["1st", "2nd", "3rd", "4th+"]),
  color: z.string().min(1),
  engineCC: z.coerce.number().min(0),
  mileage: z.string().min(1),
  description: z.string().min(20, "Please add at least 20 characters"),
  expectedPrice: z.coerce.number().min(10000),
  customerName: z.string().min(2),
  phone: z.string().min(10),
  email: z.string().email(),
  city: z.string().min(2),
  state: z.string().min(2),
});
type FormValues = z.infer<typeof schema>;

function SellPage() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, setValue, watch, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      manufacturingYear: 2020, registrationYear: 2020,
      fuelType: "Petrol", transmission: "Manual", owner: "1st",
      kilometers: 30000, engineCC: 1200, mileage: "16 kmpl", expectedPrice: 500000,
    },
  });

  const onSubmit = async (v: FormValues) => {
    await api.createSellRequest({
      ...v,
      images: [`https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80`],
      videos: [],
    });
    toast.success("Request submitted! Our team will contact you within 24 hours.");
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (submitted) {
    return (
      <div className="container-x py-20 text-center max-w-xl mx-auto">
        <div className="h-16 w-16 mx-auto rounded-full gold-gradient grid place-items-center shadow-gold mb-6">
          <CheckCircle2 className="h-8 w-8 text-charcoal" />
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-bold">Thank you!</h1>
        <p className="text-muted-foreground mt-3">
          Your car submission is now under review. Our team will call you within 24 hours to schedule a free inspection and finalize the offer.
        </p>
        <Button className="mt-6" onClick={() => setSubmitted(false)}>Submit another car</Button>
      </div>
    );
  }

  return (
    <>
      <section className="relative overflow-hidden bg-charcoal text-white">
        <div className="absolute inset-0 opacity-25">
          <img src="https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=2000&q=80" alt="" className="h-full w-full object-cover" />
        </div>
        <div className="relative container-x py-16 md:py-24">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-gold mb-3">Sell your car</div>
            <h1 className="font-display text-4xl md:text-5xl font-bold">Get the best price for your car — the easy way.</h1>
            <p className="mt-4 text-white/80">Free doorstep inspection · Instant valuation · Same-day payment · Zero paperwork stress.</p>
            <div className="mt-6 flex gap-6 text-sm text-white/70">
              <div><span className="text-gold font-bold text-lg">1</span> Submit details</div>
              <div><span className="text-gold font-bold text-lg">2</span> Free inspection</div>
              <div><span className="text-gold font-bold text-lg">3</span> Instant payment</div>
            </div>
          </div>
        </div>
      </section>

      <form onSubmit={handleSubmit(onSubmit)} className="container-x py-14 grid lg:grid-cols-[1fr_320px] gap-10">
        <Card className="p-6 md:p-8 space-y-8 border-border/70">
          <div>
            <h2 className="font-display text-xl font-bold mb-1">Vehicle Details</h2>
            <p className="text-sm text-muted-foreground">Tell us about your car</p>
            <div className="grid md:grid-cols-2 gap-4 mt-6">
              <Field label="Brand" error={errors.brand?.message}>
                <Select value={watch("brand")} onValueChange={(v) => setValue("brand", v)}>
                  <SelectTrigger><SelectValue placeholder="Select brand" /></SelectTrigger>
                  <SelectContent>{BRANDS.map((b) => <SelectItem key={b.name} value={b.name}>{b.name}</SelectItem>)}</SelectContent>
                </Select>
              </Field>
              <Field label="Model" error={errors.model?.message}><Input {...register("model")} placeholder="e.g. City" /></Field>
              <Field label="Variant" error={errors.variant?.message}><Input {...register("variant")} placeholder="e.g. ZX CVT" /></Field>
              <Field label="Color" error={errors.color?.message}><Input {...register("color")} placeholder="e.g. Pearl White" /></Field>
              <Field label="Manufacturing Year" error={errors.manufacturingYear?.message}><Input type="number" {...register("manufacturingYear")} /></Field>
              <Field label="Registration Year" error={errors.registrationYear?.message}><Input type="number" {...register("registrationYear")} /></Field>
              <Field label="Fuel Type">
                <Select value={watch("fuelType")} onValueChange={(v) => setValue("fuelType", v as FormValues["fuelType"])}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["Petrol", "Diesel", "Electric", "Hybrid", "CNG"].map((f) => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Transmission">
                <Select value={watch("transmission")} onValueChange={(v) => setValue("transmission", v as FormValues["transmission"])}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Manual">Manual</SelectItem>
                    <SelectItem value="Automatic">Automatic</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Kilometers Driven" error={errors.kilometers?.message}><Input type="number" {...register("kilometers")} /></Field>
              <Field label="Owner">
                <Select value={watch("owner")} onValueChange={(v) => setValue("owner", v as FormValues["owner"])}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["1st", "2nd", "3rd", "4th+"].map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Engine (CC)" error={errors.engineCC?.message}><Input type="number" {...register("engineCC")} /></Field>
              <Field label="Mileage" error={errors.mileage?.message}><Input {...register("mileage")} placeholder="e.g. 18 kmpl" /></Field>
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold mb-3">Description</h3>
            <Textarea rows={4} {...register("description")} placeholder="Condition, service history, features, reason for sale..." />
            {errors.description && <p className="text-xs text-destructive mt-1">{errors.description.message}</p>}
          </div>

          <div>
            <h3 className="font-display text-lg font-bold mb-3">Upload Photos</h3>
            <div className="rounded-xl border-2 border-dashed border-border p-8 text-center">
              <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
              <div className="text-sm font-medium">Drag & drop photos or click to browse</div>
              <div className="text-xs text-muted-foreground mt-1">Up to 15 images · JPG or PNG · Max 10 MB each</div>
              <Button type="button" variant="outline" className="mt-3" size="sm">Choose Files</Button>
              <p className="text-[11px] text-muted-foreground mt-3">Upload is disabled in this demo — a sample photo will be attached.</p>
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold mb-3">Your Details</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <Field label="Expected Price (₹)" error={errors.expectedPrice?.message}><Input type="number" {...register("expectedPrice")} /></Field>
              <Field label="Full Name" error={errors.customerName?.message}><Input {...register("customerName")} /></Field>
              <Field label="Phone" error={errors.phone?.message}><Input {...register("phone")} placeholder="+91" /></Field>
              <Field label="Email" error={errors.email?.message}><Input type="email" {...register("email")} /></Field>
              <Field label="City" error={errors.city?.message}><Input {...register("city")} /></Field>
              <Field label="State" error={errors.state?.message}><Input {...register("state")} /></Field>
            </div>
          </div>
        </Card>

        <aside>
          <div className="lg:sticky lg:top-24 space-y-4">
            <Card className="p-6 gold-gradient text-charcoal shadow-gold border-0">
              <Sparkles className="h-6 w-6 mb-2" />
              <div className="font-display text-xl font-bold">Why Sunshine?</div>
              <ul className="mt-3 space-y-2 text-sm">
                <li>✓ Fair, transparent pricing</li>
                <li>✓ Free home inspection</li>
                <li>✓ Instant bank transfer</li>
                <li>✓ All RC transfer handled</li>
                <li>✓ 15,000+ happy sellers</li>
              </ul>
            </Card>
            <Button type="submit" size="lg" disabled={isSubmitting} className="w-full gold-gradient text-charcoal font-semibold shadow-gold">
              {isSubmitting ? "Submitting..." : "Submit for Valuation"}
            </Button>
            <p className="text-xs text-muted-foreground text-center">By submitting, you agree to be contacted by our team.</p>
          </div>
        </aside>
      </form>
    </>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <Label className="text-xs font-medium mb-1.5 block">{label}</Label>
      {children}
      {error && <p className="text-xs text-destructive mt-1">{error}</p>}
    </div>
  );
}
