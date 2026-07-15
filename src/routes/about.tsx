import { createFileRoute } from "@tanstack/react-router";
import { Award, Users, Heart, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About — Sunshine Cars" }, { name: "description", content: "Sunshine Cars is India's premier certified pre-owned car destination since 2004. Learn our story, mission and values." }] }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-charcoal text-white">
        <div className="absolute inset-0 opacity-40">
          <img src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=2000&q=80" alt="" className="h-full w-full object-cover" />
        </div>
        <div className="relative container-x py-20 md:py-28 max-w-3xl">
          <div className="text-xs font-semibold uppercase tracking-[0.3em] text-gold mb-4">Since 2004</div>
          <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight">Trust. Transparency. <span className="text-gold-gradient">Timeless craftsmanship.</span></h1>
          <p className="mt-5 text-white/80 max-w-xl">Two decades of putting customers first in India's pre-owned car market.</p>
        </div>
      </section>

      <section className="container-x py-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-3">Our Story</div>
          <h2 className="font-display text-3xl md:text-4xl font-bold">From a single showroom to India's most-loved pre-owned brand.</h2>
          <p className="text-muted-foreground mt-4 leading-relaxed">
            Founded in 2004 in Mumbai, Sunshine Cars started with a simple belief: buying a used car should feel as reassuring as buying a new one.
            Twenty years later, we've delivered over 15,000 certified vehicles to families, professionals and enthusiasts across India — each one backed
            by our 200-point inspection and industry-leading warranty.
          </p>
          <p className="text-muted-foreground mt-4 leading-relaxed">
            Today we operate five flagship showrooms across Mumbai, Pune, Bangalore, Delhi and Hyderabad, alongside a modern digital platform for
            transparent browsing, comparison and doorstep test drives.
          </p>
        </div>
        <img src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1200&q=80" alt="Showroom" className="rounded-3xl w-full aspect-[4/3] object-cover shadow-luxe" />
      </section>

      <section className="container-x py-16">
        <div className="grid gap-6 md:grid-cols-4">
          {[
            { icon: Sparkles, title: "Our Mission", desc: "To make pre-owned car ownership transparent, joyful and worry-free for every Indian." },
            { icon: Heart, title: "Our Values", desc: "Integrity, craftsmanship, empathy — in every conversation, inspection and handover." },
            { icon: Award, title: "Awards", desc: "5-time winner of India's Most Trusted Pre-Owned Dealership by AutoConclave." },
            { icon: Users, title: "The Team", desc: "60+ automotive experts, certified engineers and customer advocates." },
          ].map((b) => (
            <Card key={b.title} className="p-6 border-border/70">
              <div className="h-10 w-10 rounded-full gold-gradient grid place-items-center mb-3">
                <b.icon className="h-5 w-5 text-charcoal" />
              </div>
              <div className="font-display text-lg font-bold">{b.title}</div>
              <p className="text-sm text-muted-foreground mt-2">{b.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="container-x pb-20">
        <div className="text-center mb-10">
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-2">Our Showrooms</div>
          <h2 className="font-display text-3xl font-bold">Experience Sunshine, in person</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { city: "Mumbai", img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80" },
            { city: "Bangalore", img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80" },
            { city: "Delhi", img: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=800&q=80" },
          ].map((s) => (
            <div key={s.city} className="relative rounded-2xl overflow-hidden group aspect-[4/3]">
              <img src={s.img} alt={s.city} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <div className="text-xs uppercase tracking-widest text-gold">Showroom</div>
                <div className="font-display text-2xl font-bold">{s.city}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
