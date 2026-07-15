import { Link } from "@tanstack/react-router";
import { Heart, Scale, Share2, Fuel, Gauge, Calendar, Settings } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useCompare, useWishlist } from "@/lib/store";
import { formatPrice, formatKm } from "@/lib/api";
import { toast } from "sonner";
import type { Vehicle } from "@/lib/types";

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const wishlist = useWishlist();
  const compare = useCompare();

  const share = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const url = `${window.location.origin}/vehicles/${vehicle.slug}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: `${vehicle.brand} ${vehicle.model}`, url });
      } else {
        await navigator.clipboard.writeText(url);
        toast.success("Link copied to clipboard");
      }
    } catch {
      /* ignore */
    }
  };

  return (
    <Card className="group relative overflow-hidden border-border/70 hover:shadow-luxe transition-all duration-500 hover:-translate-y-1 bg-card p-0 gap-0">
      <Link to="/vehicles/$slug" params={{ slug: vehicle.slug }} className="block">
        <div className="relative aspect-[16/10] overflow-hidden bg-muted">
          <img
            src={vehicle.images[0]}
            alt={`${vehicle.brand} ${vehicle.model}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {vehicle.featured && <Badge className="gold-gradient text-charcoal border-0 font-semibold">Featured</Badge>}
            {vehicle.certified && <Badge className="bg-success text-success-foreground border-0">Certified</Badge>}
            {vehicle.hotDeal && <Badge className="bg-destructive text-destructive-foreground border-0">Hot Deal</Badge>}
            {vehicle.recentlyAdded && !vehicle.featured && <Badge variant="secondary">New</Badge>}
          </div>
          {vehicle.priceDrop && (
            <div className="absolute top-3 right-3">
              <Badge className="bg-destructive text-destructive-foreground border-0">
                ↓ {formatPrice(vehicle.priceDrop)} off
              </Badge>
            </div>
          )}
          {vehicle.status === "sold" && (
            <div className="absolute inset-0 bg-charcoal/70 grid place-items-center">
              <span className="text-white text-3xl font-display font-bold rotate-[-8deg] border-4 border-white px-6 py-1">SOLD</span>
            </div>
          )}
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">{vehicle.brand}</div>
              <div className="font-display font-semibold text-lg leading-tight truncate">{vehicle.model}</div>
              <div className="text-xs text-muted-foreground truncate">{vehicle.variant}</div>
            </div>
            <div className="text-right shrink-0">
              <div className="font-display text-xl font-bold text-gold-gradient">{formatPrice(vehicle.price)}</div>
              {vehicle.negotiable && <div className="text-[10px] text-muted-foreground">Negotiable</div>}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {vehicle.manufacturingYear}</div>
            <div className="flex items-center gap-1.5"><Gauge className="h-3.5 w-3.5" /> {formatKm(vehicle.kilometers)}</div>
            <div className="flex items-center gap-1.5"><Fuel className="h-3.5 w-3.5" /> {vehicle.fuelType}</div>
            <div className="flex items-center gap-1.5"><Settings className="h-3.5 w-3.5" /> {vehicle.transmission}</div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <div className="text-[11px] text-muted-foreground">{vehicle.owner} owner · {vehicle.city}</div>
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                aria-label="Wishlist"
                onClick={(e) => {
                  e.preventDefault(); e.stopPropagation();
                  wishlist.toggle(vehicle.id);
                  toast.success(wishlist.has(vehicle.id) ? "Removed from wishlist" : "Added to wishlist");
                }}
              >
                <Heart className={`h-4 w-4 ${wishlist.has(vehicle.id) ? "fill-destructive text-destructive" : ""}`} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                aria-label="Compare"
                onClick={(e) => {
                  e.preventDefault(); e.stopPropagation();
                  compare.toggle(vehicle.id);
                  toast.success(compare.has(vehicle.id) ? "Removed from compare" : "Added to compare");
                }}
              >
                <Scale className={`h-4 w-4 ${compare.has(vehicle.id) ? "text-gold" : ""}`} />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8" aria-label="Share" onClick={share}>
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </Link>
    </Card>
  );
}
