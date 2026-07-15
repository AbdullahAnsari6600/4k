import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock, MessageCircle, Facebook, Instagram, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { useState } from "react";
import { api } from "@/lib/api";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact — Sunshine Cars" }, { name: "description", content: "Get in touch with Sunshine Cars. Visit our showrooms, call, WhatsApp or send a message." }] }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ customerName: "", phone: "", email: "", message: "" });
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.customerName || !form.phone) return toast.error("Name and phone required");
    await api.createInquiry({ ...form, type: "Inquiry" });
    toast.success("Message sent! We'll be in touch.");
    setForm({ customerName: "", phone: "", email: "", message: "" });
  };

  return (
    <>
      <section className="bg-gradient-to-b from-gold-soft to-transparent">
        <div className="container-x py-14 text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.3em] text-gold mb-3">Get in touch</div>
          <h1 className="font-display text-4xl md:text-5xl font-bold">Talk to us</h1>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">We'd love to help you find your next car — or answer any question you have.</p>
        </div>
      </section>

      <section className="container-x py-14 grid lg:grid-cols-[1.2fr_1fr] gap-8">
        <Card className="p-6 md:p-8 border-border/70">
          <h2 className="font-display text-2xl font-bold mb-1">Send us a message</h2>
          <p className="text-sm text-muted-foreground mb-6">We respond within 4 business hours.</p>
          <form className="space-y-4" onSubmit={submit}>
            <div className="grid md:grid-cols-2 gap-4">
              <div><Label>Full Name</Label><Input value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} /></div>
              <div><Label>Phone</Label><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91" /></div>
            </div>
            <div><Label>Email</Label><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            <div><Label>Message</Label><Textarea rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></div>
            <Button type="submit" className="gold-gradient text-charcoal font-semibold shadow-gold">Send message</Button>
          </form>
        </Card>

        <div className="space-y-4">
          <Card className="p-6 border-border/70">
            <div className="grid gap-5">
              <ContactRow icon={Phone} label="Call us" value="+91 99999 99999" href="tel:+919999999999" />
              <ContactRow icon={MessageCircle} label="WhatsApp" value="+91 99999 99999" href="https://wa.me/919999999999" />
              <ContactRow icon={Mail} label="Email" value="hello@sunshinecars.in" href="mailto:hello@sunshinecars.in" />
              <ContactRow icon={MapPin} label="Address" value="Sunshine Showroom, Andheri West, Mumbai 400058" />
              <ContactRow icon={Clock} label="Hours" value="Mon – Sun · 10:00 AM to 8:30 PM" />
            </div>
            <div className="flex gap-2 mt-6 pt-6 border-t">
              <a href="#" className="h-10 w-10 rounded-full border grid place-items-center hover:bg-gold hover:text-charcoal hover:border-gold transition"><Facebook className="h-4 w-4" /></a>
              <a href="#" className="h-10 w-10 rounded-full border grid place-items-center hover:bg-gold hover:text-charcoal hover:border-gold transition"><Instagram className="h-4 w-4" /></a>
              <a href="#" className="h-10 w-10 rounded-full border grid place-items-center hover:bg-gold hover:text-charcoal hover:border-gold transition"><Youtube className="h-4 w-4" /></a>
            </div>
          </Card>

          <div className="rounded-2xl overflow-hidden border border-border/70 aspect-[4/3]">
            <iframe
              title="map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15087.87!2d72.8347!3d19.1197!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDA3JzEwLjkiTiA3MsKwNTAnMDUuMCJF!5e0!3m2!1sen!2sin!4v1700000000000"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}

function ContactRow({ icon: Icon, label, value, href }: { icon: React.ElementType; label: string; value: string; href?: string }) {
  const inner = (
    <div className="flex items-start gap-3">
      <div className="h-10 w-10 rounded-full gold-gradient grid place-items-center shrink-0">
        <Icon className="h-4 w-4 text-charcoal" />
      </div>
      <div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="font-medium">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href} className="hover:text-gold block">{inner}</a> : inner;
}
