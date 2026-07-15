import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 bg-charcoal text-white/80">
      <div className="container-x py-16 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="h-9 w-9 rounded-full gold-gradient grid place-items-center text-charcoal font-bold">S</div>
            <div className="font-display text-xl text-white">Sunshine Cars</div>
          </div>
          <p className="text-sm leading-relaxed">
            India's most trusted destination for certified pre-owned luxury and family cars.
            Transparent pricing. Quality assurance. Peace of mind.
          </p>
        </div>
        <div>
          <div className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Explore</div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/vehicles" className="hover:text-gold">All Vehicles</Link></li>
            <li><Link to="/offers" className="hover:text-gold">Offers</Link></li>
            <li><Link to="/sell" className="hover:text-gold">Sell Your Car</Link></li>
            <li><Link to="/compare" className="hover:text-gold">Compare</Link></li>
            <li><Link to="/wishlist" className="hover:text-gold">Wishlist</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Company</div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-gold">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-gold">Contact</Link></li>
            <li><Link to="/admin" className="hover:text-gold">Admin Portal</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Reach Us</div>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3"><MapPin className="h-4 w-4 mt-0.5 text-gold shrink-0" /> Sunshine Showroom, Andheri West, Mumbai 400058</li>
            <li className="flex gap-3"><Phone className="h-4 w-4 mt-0.5 text-gold shrink-0" /> +91 99999 99999</li>
            <li className="flex gap-3"><Mail className="h-4 w-4 mt-0.5 text-gold shrink-0" /> hello@sunshinecars.in</li>
          </ul>
          <div className="flex gap-3 mt-5">
            <a href="#" aria-label="Facebook" className="h-9 w-9 rounded-full border border-white/20 grid place-items-center hover:bg-gold hover:text-charcoal hover:border-gold transition"><Facebook className="h-4 w-4" /></a>
            <a href="#" aria-label="Instagram" className="h-9 w-9 rounded-full border border-white/20 grid place-items-center hover:bg-gold hover:text-charcoal hover:border-gold transition"><Instagram className="h-4 w-4" /></a>
            <a href="#" aria-label="YouTube" className="h-9 w-9 rounded-full border border-white/20 grid place-items-center hover:bg-gold hover:text-charcoal hover:border-gold transition"><Youtube className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x py-5 text-xs text-white/50 flex flex-wrap justify-between gap-3">
          <div>© {new Date().getFullYear()} Sunshine Cars. All rights reserved.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gold">Privacy Policy</a>
            <a href="#" className="hover:text-gold">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/919999999999"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-[#25D366] grid place-items-center shadow-luxe hover:scale-105 transition-transform"
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-white">
        <path d="M12.05 2C6.5 2 2 6.48 2 12a9.9 9.9 0 001.44 5.14L2 22l5-1.3A10 10 0 1012.05 2zm5.85 14.25c-.24.68-1.42 1.3-1.96 1.34-.5.04-1.13.2-3.8-.79-3.19-1.19-5.2-4.5-5.36-4.72-.16-.22-1.28-1.7-1.28-3.24 0-1.54.81-2.3 1.09-2.62.28-.32.6-.4.8-.4.2 0 .4 0 .58.01.19.01.44-.07.68.52.24.6.83 2.06.9 2.2.07.15.12.32.02.53-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.16.29.73 1.2 1.57 1.94 1.08.96 2 .26 2.3.1.29-.16 1.14-.47 1.3-.92.15-.45.15-.83.1-.92-.04-.09-.18-.14-.38-.24-.2-.1-1.14-.56-1.32-.62-.18-.07-.31-.1-.44.1-.14.2-.5.62-.6.75-.11.13-.22.15-.42.05a4.6 4.6 0 01-1.36-.84 5.14 5.14 0 01-.94-1.17c-.1-.17 0-.26.09-.35.09-.08.2-.22.3-.33.1-.11.13-.19.2-.32.06-.13.03-.24-.02-.34-.05-.1-.44-1.07-.6-1.47-.16-.4-.32-.35-.44-.35h-.38a.73.73 0 00-.53.24 2.19 2.19 0 00-.68 1.6c0 .95.7 1.87.79 2 .1.13 1.38 2.1 3.35 2.94.47.2.83.32 1.12.42.47.15.9.13 1.24.08.38-.06 1.17-.48 1.34-.94.17-.47.17-.87.12-.95z"/>
      </svg>
    </a>
  );
}
