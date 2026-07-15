import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VehicleCard } from "@/components/vehicle/VehicleCard";
import { api } from "@/lib/api";
import { useWishlist } from "@/lib/store";

export const Route = createFileRoute("/wishlist")({
  head: () => ({ meta: [{ title: "Your Wishlist — Sunshine Cars" }] }),
  component: WishlistPage,
});

function WishlistPage() {
  const wishlist = useWishlist();
  const { data: vehicles = [] } = useQuery({ queryKey: ["vehicles"], queryFn: api.listVehicles });
  const saved = vehicles.filter((v) => wishlist.ids.includes(v.id));

  return (
    <div className="container-x py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl md:text-4xl font-bold">Your Wishlist</h1>
          <p className="text-muted-foreground mt-1">{saved.length} saved car{saved.length !== 1 && "s"}</p>
        </div>
        {saved.length > 0 && (
          <Button variant="outline" onClick={wishlist.clear}>Clear all</Button>
        )}
      </div>
      {saved.length === 0 ? (
        <div className="text-center py-20 border border-dashed rounded-2xl">
          <Heart className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <div className="font-display text-2xl mb-2">No cars saved yet</div>
          <p className="text-muted-foreground mb-6">Tap the heart icon on any car to save it here.</p>
          <Link to="/vehicles"><Button className="gold-gradient text-charcoal font-semibold">Browse Cars</Button></Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {saved.map((v) => <VehicleCard key={v.id} vehicle={v} />)}
        </div>
      )}
    </div>
  );
}
