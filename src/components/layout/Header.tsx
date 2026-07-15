import { Link } from "@tanstack/react-router";
import { Menu, Heart, Scale, Sun, Moon, Phone, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useWishlist, useCompare, useTheme } from "@/lib/store";
import { useState } from "react";

const links = [
  { to: "/vehicles", label: "Vehicles" },
  { to: "/offers", label: "Offers" },
  { to: "/sell", label: "Sell Your Car" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const wishlist = useWishlist();
  const compare = useCompare();
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 glass border-b border-border/60">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="h-9 w-9 rounded-full gold-gradient grid place-items-center text-charcoal font-bold shadow-gold">
            S
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg font-bold tracking-tight">Sunshine Cars</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Certified Pre-Owned</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors relative"
              activeProps={{ className: "text-foreground" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <Link to="/vehicles" className="hidden md:block">
            <Button variant="ghost" size="icon" aria-label="Search">
              <Search className="h-5 w-5" />
            </Button>
          </Link>
          <Link to="/wishlist" className="relative">
            <Button variant="ghost" size="icon" aria-label="Wishlist">
              <Heart className="h-5 w-5" />
              {wishlist.ids.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 rounded-full gold-gradient text-[10px] font-bold text-charcoal grid place-items-center">
                  {wishlist.ids.length}
                </span>
              )}
            </Button>
          </Link>
          <Link to="/compare" className="relative">
            <Button variant="ghost" size="icon" aria-label="Compare">
              <Scale className="h-5 w-5" />
              {compare.ids.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 rounded-full gold-gradient text-[10px] font-bold text-charcoal grid place-items-center">
                  {compare.ids.length}
                </span>
              )}
            </Button>
          </Link>
          <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle theme">
            {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </Button>
          <a href="tel:+919999999999" className="hidden md:block">
            <Button className="gold-gradient text-charcoal hover:opacity-90 font-semibold shadow-gold">
              <Phone className="h-4 w-4 mr-2" /> Call
            </Button>
          </a>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <div className="mt-8 flex flex-col gap-1">
                {links.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="px-3 py-3 rounded-lg text-base font-medium hover:bg-muted"
                  >
                    {l.label}
                  </Link>
                ))}
                <Link
                  to="/admin"
                  onClick={() => setOpen(false)}
                  className="px-3 py-3 rounded-lg text-base font-medium hover:bg-muted text-muted-foreground"
                >
                  Admin Portal
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
